import webview
import json
import tempfile
import base64
import logging

from services.document_chunker import DocumentChunker
from services.keyword_extractor import KeywordExtractor
from services.meta_text_extractor import MetaTextExtractor
from pathlib import Path
from models.document import Document
from models.chunk import Chunk
from services.vector_extractor import Vectorizer
from services.file_scanner import DocumentScanner
from services.search_engine import SearchEngine
from repositories.database import LocalDataStorage
from services.file_processor import FileProcessor

import logging

logging.getLogger("pypdf").setLevel(logging.ERROR)

# Get the directory where database_test file is located
BASE_DB = Path(__file__).resolve().parent

# Create a path to the database file from repositories folder.
DB_PATH = BASE_DB / "repositories" / "HUT_DATA.db"

class DataExtractor:
    """
    
    """
    def __init__(self):
        self._keyword_extractor = KeywordExtractor(     
            lan = "sv",
            n = 2, # Amount of words per phrase
            dedupLim = 0.4, # Let duplicates
            top = 25,  # Amount of results
            features = None
        )
        self._vectorizer = Vectorizer()

    def get_chunks(self, raw_document: str, document_name: str) -> list[str]:
        chunker = DocumentChunker(raw_document, document_name)
        return chunker.chunk_document()
     
class DesktopBridge:
    """ 
    Acts as a bridge between frontend and backend.
    """
    def __init__(self, search_engine: SearchEngine, data_extractor: DataExtractor, file_scanner: DocumentScanner, database: LocalDataStorage):
        self.search_engine = search_engine
        self._window = None
        self.data_extractor = data_extractor
        self.file_scanner = file_scanner
        self.database = database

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
        print("Success")
        print(folderP)
        try:
            FileProcessor(self.data_extractor, self.file_scanner, folderPath,  self.database).process_all_documents()
        except Exception as e:
            print(f"Error in process_all_documents: {e}")
            raise
        return str(folderPath)

    def search_text(self, query: str):
        query_doc = self.search_engine.process_query(query)
        if not query_doc:
            return []

        search_match, search_low = self.search_engine.search(query_doc)

        for i, item in enumerate(search_low):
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

        return search_match

    def search_by_document(self, document_input):
        """
        Get the document from frontend. 
        Create a temporary file if needed.
        Process the document in same way as a search query with SearchEngine
        Remove the file
        """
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
                    doc_search, search_low = self.search_engine.search(doc)
                    
                    for i, item in enumerate(search_low):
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

                    return doc_search
                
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

def main():
    """
    Instatiation of relevant classes and start program in react
    """
    data_extractor = DataExtractor()
    file_scanner = DocumentScanner()
    database = LocalDataStorage(DB_PATH)
    
    search_engine = SearchEngine(data_extractor, database)

    bridge = DesktopBridge(search_engine, data_extractor, file_scanner, database)
    window = webview.create_window(
        title="SuSearch",
        url="http://localhost:5173",
        js_api=bridge
    )
    bridge._window = window

    webview.start(
        debug=True,
        private_mode=False
    )

    
if __name__ == "__main__":
    main()