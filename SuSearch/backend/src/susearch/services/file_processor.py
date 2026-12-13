import json

from services.meta_text_extractor import MetaTextExtractor
from pathlib import Path
from models.document import Document
from models.chunk import Chunk

file_explorer_path = Path(__file__).resolve().parent.parent

class FileProcessor:
    def __init__(self, data_extractor, document_scanner, folder, database, status_report=None):
        self.data_extractor = data_extractor
        self.document_scanner = document_scanner
        self.folder = folder
        self.database = database
        self.status_report = status_report
        self.meta_text_extractor = MetaTextExtractor()
        
        
    def process_all_documents(self):
        folder_data = self.document_scanner.fetch_data()
        files = folder_data.get("files", {})
        total = len(files)

        for i, (file_path, file_info) in enumerate(files.items(), start=1):
            if not file_info['name'].endswith(('.pdf', '.docx', '.txt')) or not file_path.endswith(('.pdf', '.docx', '.txt')):
                continue

            if file_info['name'].startswith(('.', '_')):
                print(f"\nIgnore {file_info['name']}")
                continue
            
            name = file_info["name"]
            file_full_path = self.folder / file_path
            
            try:
                print(f"\nName: {file_info['name']}")
                
                with open(file_explorer_path/"services/file_tracker.json", "r", encoding="utf-8") as file:
                    data = json.load(file)

                    file_record = data.get("files", {}).get(file_path, {})

                if file_record.get("state") is not True:
                     print(f"Skipping {file_info['name']}")
                     continue
                if self.status_report:
                    self.status_report(f"Skannar fil: {i}/{total}\n{Path(file_path).name}")

                self.process_document(name, file_full_path)

                if self.status_report:
                    self.status_report(f"Done with {name}")
                
            except Exception as e:
                print(f"Error processing file {name}: {e}")

    def process_document(self, name: str, folder: str ):
        raw_text = self.meta_text_extractor.extract_text(folder)
        chunks = self.data_extractor.get_chunks(raw_text, name)
        metadata = self.meta_text_extractor.extract_metadata(folder)
        preview_text = self.meta_text_extractor.extract_preview(raw_text)
        keyword_extractor = self.data_extractor._keyword_extractor
        extract_yake = keyword_extractor.get_yake([raw_text])
        full_extract_yake = extract_yake[0] if extract_yake else []

        # A dynamic lenth on the keyword limit based on the amount of chunks 1 chunk is 5 keywords max 70 keywords
        keyword_limit = min(max(3, len(chunks) * 5), 70)
        keywords = full_extract_yake[:keyword_limit]
        print(f"{name}: {len(keywords)} keywords genererade (från {len(chunks)} chunks)")

        try:
            rel_path = Path(folder).resolve().relative_to(Path(self.folder).resolve())
            folder_elements = list(rel_path.parent.parts)
        except ValueError:
            folder_elements = []

        print(folder_elements)

        document = Document(
            name = name,
            path = folder,
            folder_elements = folder_elements,
            raw_text = raw_text,
            preview_text = preview_text,
            keywords = keywords,
            metadata = metadata
            # state = state
        )

        extract_ner = keyword_extractor.get_ner(chunks)
        vector_results = self.data_extractor._vectorizer.vectorize_chunks(chunks, Path(document.name).stem)

        for index, (chunk, ner, vector) in enumerate(zip(chunks, extract_ner, vector_results), start=1):
            ultimate_chunk = Chunk(text=chunk, source=name, keywords=[],keynames=ner, vector=vector)
            document.add_chunk(ultimate_chunk)

        self.database.save_document(document)


