import webview
import tempfile
import base64
import multiprocessing
import logging
import sys
import json
import os
import platform
import subprocess
import threading
from pathlib import Path

from services.file_scanner import DocumentScanner
from services.search_engine import SearchEngine
from repositories.database import LocalDataStorage
from services.file_processor import FileProcessor
from services.data_extractor import DataExtractor


logging.getLogger("pypdf").setLevel(logging.ERROR)

class DesktopBridge:
    """ 
    Acts as a bridge between frontend and backend.
    """
    def __init__(self):
        self.search_engine = None
        self.data_extractor = None
        self.file_scanner = None
        self.database = None
        self._window = None
        self.is_ready = False
        self._cancelEvent = threading.Event()

    def get_file_path(self, doc_id):
        """
            Checks the document's file path and open it by deafult. 
            If no file path is found the method returns without opening a file. 
        
            Args: 
                doc_id: The ID of the document.
            
            Raises: 
                RuntimeError: If a file path is found but the operating system is unsupported. 
        """
        db_file_path = self.database.file_docid(doc_id)
        system = platform.system()
        print(db_file_path)
        if db_file_path:
            if system == "Windows":
                os.startfile(db_file_path)
            elif system == "Darwin":
                subprocess.run(["open", db_file_path], check=True)
            elif system == "Linux": 
                subprocess.run(["xdg-open", db_file_path], check=True)
            else:
                raise RuntimeError(f"The program doesn't support the {system} operating system ")         
            
            return Path(db_file_path).as_uri()
        return None

    def open_folder(self, doc_id):
        """
            Checks the document's path and opens it's folder it's saved in if it exsits.  
                
            Args: 
                doc_id: The ID of the document.
    
            Returns:
                str: The path to the current folder the document is saved in.    
                    
            Raises: 
                RuntimeError: If a file path is found but the operating system is unsupported. 
        """
        db_folder_path = self.database.file_docid(doc_id)
        system = platform.system()
        print(db_folder_path)
        openFolder = Path(db_folder_path).parent
        if openFolder.exists():
            if system == "Windows":
                os.startfile(openFolder)
            elif system == "Darwin":
                subprocess.run(["open", str(openFolder)], check=True)
            elif system == "Linux": 
                subprocess.run(["xdg-open", str(openFolder)], check=True)
            else:
                raise RuntimeError(f"The program doesn't support the {system} operating system ")   

        return str(openFolder)
    

    def check_load_ready(self):
        return self.is_ready

    def list_folders(self, folder):
        path = Path(folder)
        if not path.is_dir():
            return []
        return sorted(
            p.name for p in path.iterdir()
            if p.is_dir() and not p.name.startswith((".", "_"))
    )
    
    def select_folder(self):
        if not self._window:
            return None
        result = self._window.create_file_dialog(webview.FileDialog.FOLDER)
        if not result:
            return None
        if result:
            results = result[0] 
        return str(Path(results))
    
    def handle_documents(self, folder=None, excluded=None):
        folderP = folder or self.select_folder()
        if not folderP:
            print("Canceled")
            return
        folderPath = Path(folderP).resolve()
        self._cancelEvent.clear()

        def send_status(message: str):
            self._window.evaluate_js(f"window.onScanProgress?.({json.dumps(message)})")

        print("Success")
        print(folderP)
        try:
            FileProcessor(self.data_extractor, self.file_scanner, folderPath,  self.database, status_report=send_status, cancel_event=self._cancelEvent, excluded=excluded).process_all_documents()
        except Exception as e:
            print(f"Error in process_all_documents: {e}")
            raise
        return str(folderPath)

    def cancel(self):
        self._cancelEvent.set()

    def search_text(self, query: str):
        if not self.is_ready:
            return []
        
        query_doc = self.search_engine.process_query(query)
        if not query_doc:
            return []

        search_match, search_low = self.search_engine.search(query_doc)
        terminal_print_format(search_low)
        terminal_print_format(search_match)

        return search_match

    def search_by_document(self, document_input):
        """
        Get the document from frontend. 
        Create a temporary file if needed.
        Process the document in same way as a search query with SearchEngine
        Remove the file
        """
        if not self.is_ready:
            return []
        
        if isinstance(document_input, dict):
            if "data" in document_input:
                raw_data = document_input["data"]
                if "," in raw_data:
                    raw_data = raw_data.split(",", 1)[1]

                original_name = document_input.get("name", "upload.txt")
                suffix = Path(original_name).suffix
                with tempfile.NamedTemporaryFile(delete=False, suffix=suffix) as tmp:
                    tmp.write(base64.b64decode(raw_data))
                    tmp_path = Path(tmp.name)

                try:
                    doc = self.search_engine.process_query_document(tmp_path)
                    if not doc:
                        return []
                    doc.name = original_name
                    doc_search_match, search_low = self.search_engine.search(doc)
                    
                    terminal_print_format(search_low)
                    terminal_print_format(doc_search_match)

                    return doc_search_match
                
                finally:
                    if tmp_path.exists():
                        tmp_path.unlink()

            target_path = (
                document_input.get("path")
                or document_input.get("filePath")
                or document_input.get("name")
            )
        else:
            target_path = document_input

        if not target_path:
            return {"error": "Ingen giltig sökväg mottogs."}

        path = Path(target_path)
        if not path.is_file():
            return {"error": f"Filen hittades inte: {path}"}

        doc = self.search_engine.process_query_document(path)
        if not doc:
            return []
        
        doc.name = path.name
        return self.search_engine.search(doc)
    
    def check_for_updates(self, folder_path: str = None, excluded=None) -> dict:
        if not self.is_ready:
            return {"has_updates": False}

        if not folder_path and self._window:
            folder_path = self._window.evaluate_js("localStorage.getItem('selectedFolder')")

        if not folder_path:
            return {"has_updates": False}

        changed_files = self.file_scanner.scan_and_track(folder_path, excluded=excluded)
        return {
            "has_updates": len(changed_files) > 0,
            "count": len(changed_files),
        }
    
    def show_all_documents(self):
        if not self.is_ready:
            return []
        all_docs = self.search_engine.get_all_documents()
        return all_docs

    def reset_database(self):
        if self._window:
            confirmed = self._window.create_confirmation_dialog(
                "Återställ databas",
                "Är du säker på att du vill radera all data och börja om från början? Detta kommer nollställa programmet till sitt ursprungstillstånd."
            )
            if not confirmed:
                return {"status": "cancelled"}

        deleted = self.database.reset_database()
        if deleted:
            return {"status": "success", "message": "Databasen har återställts."}
        return {"status": "error", "message": "Kunde inte radera databasfilen."}

    
def terminal_print_format(search_result):
    """
    Function to format thre search results to a easely readable format.
    """

    for i, item in enumerate(search_result, start = 1):
        title = item.get("title") or "No Name"
        keyword_score = item.get("keyword_score", 0.0)

        matched = [
            f"{match['query_keyword']} MATCHED {match['document_keyword']} ({match['score']})"
            for match in item.get("matched_keywords", [])
        ]
        matched_ner = [
            f"{match['query_keyword']} MATCHED {match['document_keyword']} ({match['score']})"
            for match in item.get("matched_ner", [])
        ]

        print(f"{i}. {title}")
        print(f"   Total score: {item.get('score', 0.0):.4f}")
        print(f"   Keyword points: {keyword_score:.4f}")
        print(f"   Matched Keywords: {', '.join(matched) if matched else 'None'}")
        print(f"   NER points: {item.get('ner_score', 0.0):.4f}")
        print(f"   Cos score: {item.get('cos_score', 0.0):.4f}")
        print(f"   Matched NER: {', '.join(matched_ner) if matched_ner else 'None'}")

def get_ui_url():
    if getattr(sys, "frozen", False):
        base_dir = sys._MEIPASS
        index_path = os.path.join(base_dir, "frontend", "dist", "index.html")
        return f"file:///{index_path.replace(os.sep, '/')}"

    return "http://localhost:5173"

def main():
    """
    Instatiation of relevant classes and start program in react
    """
    bridge = DesktopBridge()

    def load_backend(window):
        data_extractor = DataExtractor()

        DB_FILE = "HUT_DATA.db"
        DB_DIRECTORY = "HUT DB"

        system = platform.system()
        if system == "Windows":
            WIN_DB_Path = Path(os.environ.get("LOCALAPPDATA") or (Path.home() / "AppData" / "Local"))
            DB_dir = WIN_DB_Path / DB_DIRECTORY
        elif system == "Darwin":
            DB_dir = Path.home() / "Library" / "Application Support" / DB_DIRECTORY
        else:
            raise RuntimeError(f"The program doesn't support the {system} operating system ")

        DB_dir.mkdir(parents=True, exist_ok=True)
        DB_path = DB_dir / DB_FILE

        database = LocalDataStorage(DB_path)
        
        file_scanner = DocumentScanner(database)
        search_engine = SearchEngine(data_extractor, database)

        bridge.data_extractor = data_extractor
        bridge.file_scanner = file_scanner
        bridge.database = database
        bridge.search_engine = search_engine
        bridge.is_ready = True

        window.evaluate_js("window.onBackendReady && window.onBackendReady()")
        # saved_folder = window.evaluate_js("localStorage.getItem('selectedFolder')")
        # if saved_folder:
        #     try:
        #         bridge.handle_documents(saved_folder)
        #     finally:
        #         window.evaluate_js("window.onScanDone && window.onScanDone()")

    window = webview.create_window(
        title="SuSearch",
        url=get_ui_url(),
        js_api=bridge,
        text_select=True,
    )
    bridge._window = window

    webview.start(
        load_backend,
        window,
        debug=True,
        private_mode=False
    )

if __name__ == "__main__":
    multiprocessing.freeze_support()
    main()