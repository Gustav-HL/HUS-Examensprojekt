import webview
import tempfile
import base64
import logging
import json
import os
import platform
import subprocess
from pathlib import Path

# Words that will be excluded by YAKE in keyword generation
STOPWORDS = {
    "och", "att", "det", "som", "för", "med", "till", "den", "samt",
    "ska", "skall", "kan", "har", "hade", "var", "är", "ett", "en",
    "på", "av", "om", "men", "inte", "eller", "från", "vid", "inom",
    "över", "under", "genom", "mellan", "mot", "hos", "ut", "upp",
    "sig", "sin", "sitt", "sina", "vi", "ni", "de", "dem", "deras",
    "vår", "vårt", "våra", "denna", "detta", "dessa", "här", "där",
    "när", "hur", "vad", "vilken", "vilket", "vilka", "alla", "andra",
    "olika", "även", "också", "dock", "bara", "mer", "mest", "mycket",
    "oss", "vem", "stad", "skåne", "region", "gäller", "dokument",
    "orginal", "dokumentid", "gällande", "projekt", "ange", "gör",
    "medel", "version", "projektet", "göra", "dagen", "bra", "idag",
    "dig", "saker", "nej", "man", "kommer", "går", "välkommen", "bli",
    "vill", "dig", "jag", "vara", "finns", "gick", "varit", "namn",
    "visa", "varje", "mängder", "följas", "gärna", "kom", "tycker",
    "ofta", "utan", "får", "ser", "vara", "han", "hon", "gång", "båda", 
    "varför", "Flera", "kanske", "vissa", "tror", "aäaä", "tfn", "urb", "sal",
    
    
    "ingen", "inget", "användaren", "vara", "11-16 Jenny", "bör", 
    "sådan", "sådant", "sådana", "finns", "man", "kommer", "går", 
    "samma", "själv", "själva", "jag", "gör", "göra", "ab" ,"ö", 
    "många", "efter", "minska", "bakom", "allt", "enligt", "ökad", 
    "någon", "något", "Aster kommer", "några", "ingen", "inget", "inga", 
    "två", "Lagras elektroniskt", "sådan", "sådant", "sådana", "samma", 
    "själv", "själva", "vilja", "csr dark", "csr light", "csr medi", 
    "csr-färger lidl", "bildens innehållsområde", "24096-001 hållbar",  
    "eftersom", "därför", "alltså", "både", "bland", "annat", "datum", 
    "Användaren ansvarar", "hej", "sista", "ovan", "nedan", "följande", 
    "entré", "användaren", "fler", "min", "mitt", "medlem frånvarande", 
    "din", "dina", "fram", "hemsida", "ner", "osv", "fått", "blir", 
    "tar", "skulle", "senare", "projektnamn", "projektägare", "eftersom", 
    "antalet", "blir", "kunna", "sätt", "exempel", "skulle", "använda", 
    "använder", "dela", "inkl", "sek", "moms", "malmö Anna", "era svar",
    "foto", "kompensations", "deltagare", "deltagarna", "deltagarnas", 
    "fem", "foto", "kompensations", "fanns", "finnas", "layout",
    "28-29 maj", "beslutsdatum 2022-01076", "bilaga", "bilagor", 
    "bilagan", "bilagorna", "232100-0255 läs", "fax", 
    "använder", "sida", "äs förordet", "yrkesroll e-post", "läs förordet", 
    "brödtext", "måste förstå", "demand helena", "skriver angående", 
    "11:14 del", "dmk", "liv innebär", "aldrig tidigare", "bör", "obs", 
    "tipsar aldrig", "vet", "besök kom.com", "gate", "xxx", "läs",
    "steg", "text", "tid", "era", "procent", "torsdag", "ton", "rad",
    "boka datumet", "www faktura", "a-pris belopp", "rubrik",
    "underrubrik", "avseende", "anser", "anser angående", "figur", 


    "and", "the", "for", "with", "that", "this", "from", "are", "was",
    "were", "been", "have", "has", "had", "will", "would", "could",
    "should", "can", "may", "might", "not", "but", "what", "all",
    "when", "where", "which", "who", "how", "why", "into", "than",
    "then", "there", "their", "they", "them", "these", "those", "its",
    "our", "your", "more", "most", "other", "some", "such", "only",
    "also", "very", "just", "about", "over", "after", "before", "between",
    "eur", "due",
    
    "you", "now", "a", "an", "of", "to", "in", "on", "at", "by", "day", 
    "one", "use", "make", "is", "it", "as", "be", "or", "if", "south", 
    "public", "page", "need", "needs", "specify", "please", "copyright", 
    "2021:18 layout", 
    
    
}

logging.getLogger("pypdf").setLevel(logging.ERROR)

# Get the directory where database_test file is located
BASE_DB = Path(__file__).resolve().parent

# Create a path to the database file from repositories folder.
DB_PATH = BASE_DB / "repositories" / "HUT_DATA.db"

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
    
    def select_folder(self):
        if not self._window:
            return None
        result = self._window.create_file_dialog(webview.FileDialog.FOLDER)
        if not result:
            return None
        if result:
            results = result[0] 
        return str(Path(results))
    
    def handle_documents(self):
        folderP = self.select_folder()
        if not folderP:
            print("Canceled")
            return
        folder_res = self.file_scanner.scan_and_track(folderP)
        folderPath = Path(folder_res)

        def send_status(message: str):
            self._window.evaluate_js(f"window.onScanProgress?.({json.dumps(message)})")

        print("Success")
        print(folderP)
        try:
            FileProcessor(self.data_extractor, self.file_scanner, folderPath,  self.database, status_report=send_status).process_all_documents()
        except Exception as e:
            print(f"Error in process_all_documents: {e}")
            raise
        return str(folderPath)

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


def main():
    """
    Instatiation of relevant classes and start program in react
    """
    bridge = DesktopBridge()

    def load_backend(window):
        data_extractor = DataExtractor()
        file_scanner = DocumentScanner()
        database = LocalDataStorage(DB_PATH)
        search_engine = SearchEngine(data_extractor, database)

        bridge.data_extractor = data_extractor
        bridge.file_scanner = file_scanner
        bridge.database = database
        bridge.search_engine = search_engine
        bridge.is_ready = True

        window.evaluate_js("window.onBackendReady && window.onBackendReady()")

    window = webview.create_window(
        title="SuSearch",
        url="http://localhost:5173",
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
    main()