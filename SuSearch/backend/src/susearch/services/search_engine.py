import json
import torch
from pathlib import Path
from .meta_text_extractor import MetaTextExtractor
from .keyword_matcher import KeywordMatcher
from models.document import Document
from models.chunk import Chunk
from services.cosine_similarity import cosineSimilarityCalculator
from services.vector_extractor import Vectorizer
from collections import Counter
import csv

class SearchEngine:
    def __init__(self, data_extractor, database):
        self._data_extractor = data_extractor
        self._file_handler = MetaTextExtractor()
        self._database = database

    def process_text(self, text: str, source_name: str, file_path: Path | None = None) -> Document:
        """
        Extract data from a text using the diffrent data extraction functions: DocumentChunker, KeywordExtractir, Vectorizer. 
        Creates Chunk and Document objects 
            Args:
                text (str): The text from a document
                source_name (str): 
                file_path: Either a file path or None depenting on if the search source is a File or Search with search bar

            Results:
                Document: Document
        """
        yake_result = self._data_extractor._keyword_extractor.get_yake([text])
        keywords = yake_result[0] if yake_result else []
        metadata = self._file_handler.extract_metadata(file_path) if file_path else {}
        preview_text = self._file_handler.extract_preview(text) if file_path else ""

        doc = Document(
            name=source_name,
            path=file_path if file_path else Path(source_name),
            folder_elements=[],
            raw_text=text,
            preview_text=preview_text,
            keywords=keywords,
            metadata=metadata,
        )

        chunks = self._data_extractor.get_chunks(text, source_name)
        if not chunks:
            chunks = [text]

        ner_result = self._data_extractor._keyword_extractor.get_ner(chunks)
        vector_result = self._data_extractor._vectorizer.vectorize_chunks(chunks)

        for chunk, ner, vec in zip(chunks, ner_result, vector_result):
            if hasattr(vec, "detach"):
                vec = vec.detach().cpu()

            ultimate_chunk = Chunk(
                text=chunk,
                source=source_name,
                keywords=[],
                keynames=ner,
                vector=vec,
            )
            doc.add_chunk(ultimate_chunk)

        return doc

    def process_query_document(self, file_path: Path) -> Document:
        """
        Extract text, chunk the document and generate vectors for each chunk

            Args: 
                Path(str): The filepath
            Returns: 
                Document: A Document object containing extracted data
        """
        document = self._file_handler.extract_text(file_path)
        
        processed_doc = self.process_text(document, file_path.name, file_path=file_path)
        print("Document Processed")
        return processed_doc

    def process_query(self, query: str) -> Document:
        """
        Process a text query into vectors, keywords and NER

            Args: 
                query(str): The text query entered by user
            Returns: 
                Document: A Document object containing extracted data
        """
        search_query = query.strip()

        processed_query = self.process_text(search_query, "query_text")
        print("Query Processed")
        return processed_query
    
    def get_all_documents(self) -> list[dict]:
        """
        Return all stored documents from the database with their keywords and NER
        in the same dictionary format as search().
        """
        documents_from_db = self._database.get_document_data()
        if not documents_from_db:
            return []

        ner_from_document_db = self._database.get_all_document_ner()

        results = []
        for doc_row in documents_from_db:
            metadata = doc_row.get("metadata") or {}
            doc_id = doc_row["id"]

            results.append({
                "doc_id": doc_id,
                "title": doc_row["name"],
                "file_path": doc_row["path"],
                "creation_date": metadata.get("creation_date"),
                "preview_text": doc_row.get("preview_text", ""),
                "author": metadata.get("author"),
                "score": 0.0,
                "keyword_score": 0.0,
                "ner_score": 0.0,
                "cos_score": 0.0,
                "keywords": doc_row.get("keywords") or [],
                "entities": ner_from_document_db.get(doc_id, []),
                "matched_keywords": [],
                "matched_ner": [],
            })

        return results

    def search(self, search_query_or_document: Document, return_amount = 30):
        """
        Match a processed query against stored documents in the database

            Args:
                search_query_or_document: Document
                return_amount (int): Max amount of documents to return
            Returns:
                Dict: A dictionary with the resulting matchning words or entities with scores based on matches
        """

        if not search_query_or_document:
            return []

        documents_from_db = self._database.get_document_data()
        ner_from_document_db = self._database.get_all_document_ner()
        
        if not documents_from_db:
            return []

        db_keywords_list = [
            row.get("keywords") or []
            for row in documents_from_db
        ]

        db_title_list = [
            title.get("name") or []
            for title in documents_from_db
        ]

        db_date_list = [
            date.get("creation_date") or []
            for date in documents_from_db
        ]

        query_ner = [
            entity
            for chunk in getattr(search_query_or_document, "chunks", [])
            for entity in getattr(chunk, "keynames", [])
        ]

        # Due to NER not recognizing lower case names if there are no NER entities use keywords instead 
        # Hopefully this is only used in short search queries with names
        effective_query_ner = query_ner or [
            {"word": kw["keyword"]} for kw in search_query_or_document.keywords
        ]

        matcher = KeywordMatcher(db_keywords_list)
        keyword_results = matcher.match(search_query_or_document.keywords)

        chunks = self._database.get_all_chunks()
        vectorizer = self._data_extractor._vectorizer
        query_text = [chunk.text for chunk in search_query_or_document.chunks]
        query_vector = vectorizer.vectorize(query_text)

        cos_similarity_calculator = cosineSimilarityCalculator()
        cos_results = cos_similarity_calculator.calculateChunks(query_vector, chunks)

        document_cos_scores = {}
        for data in cos_results.values():
            doc_id = data["doc_id"]
            document_cos_scores[doc_id] = max(document_cos_scores.get(doc_id, 0.0), data["score"])

        print("DB docs:", len(documents_from_db), "Keyword results:", len(keyword_results))

        total_docs = len(documents_from_db)
        entity_doc_counts = Counter()

        for chunks in ner_from_document_db.values():
            all_unique_entities = {
                (enttity.get("word") if isinstance(enttity, dict) else str(enttity)).lower().strip()
                for chunk in chunks if chunk
                for enttity in chunk
            }
            entity_doc_counts.update(all_unique_entities)

        # # Write ALL entities in the database as CSV
        # with open("ner_prevalence.csv", mode="w", newline="", encoding="utf-8-sig") as f:
        #     writer = csv.writer(f)
        #     writer.writerow(["entity", "doc_count", "total_docs", "prevalence_pct"])

        #     for entity, count in entity_doc_counts.most_common():
        #         prevalence_pct = round((count / total_docs) * 100, 2) if total_docs > 0 else 0.0
        #         writer.writerow([entity, count, total_docs, prevalence_pct])

        all_scores = []        
        ranked_results = []
        keyword_doc_counts = Counter()
        for doc_row, keyword_result in zip(documents_from_db, keyword_results):

            count_keywords = [
                (keyword.get("word") or keyword.get("keyword") or "" if isinstance(keyword, dict) else str(keyword)).lower().strip()
                for keyword in keyword_result.get("keywords", [])
                if keyword
            ]

            keyword_doc_counts.update(count_keywords)

            cos_score = document_cos_scores.get(doc_row["id"], 0.0)
            keyword_score = keyword_result["score"]

            doc_ner_chunks = ner_from_document_db.get(doc_row["id"], [])

            has_doc_ner = any(bool(chunk) for chunk in doc_ner_chunks)

            entities = []
            ner_score, matched_ner = 0.0, []
            # check if there is NER entities in the query and the db document
            if effective_query_ner and has_doc_ner:
                ner_score, matched_ner = matcher.score_ner_chunks(effective_query_ner, doc_ner_chunks, entity_doc_counts=entity_doc_counts, total_docs=total_docs)

            if effective_query_ner and has_doc_ner:
                total_score = (0.40 * cos_score) + (0.40 * keyword_score) + (0.20 * ner_score)
            
            elif keyword_score > 0:
                total_score = (0.45 * cos_score) + (0.55 * keyword_score)

            else:
                total_score = 0.60 * cos_score

            total_score = round(total_score, 4)
            print(doc_row["id"], total_score)

            all_scores.append((doc_row["id"], total_score))
            for doc_id, score in sorted(all_scores, key=lambda x: x[1], reverse=True):
                print(doc_id, score)

            if total_score < 0.45:
                continue

            metadata = doc_row.get("metadata") or {}

            ranked_results.append({
                "doc_id": doc_row["id"],
                "title": doc_row["name"],
                "file_path": doc_row["path"],
                "creation_date": metadata.get("creation_date"),
                "preview_text": doc_row.get("preview_text", ""),
                "author": metadata.get("author"),
                "score": total_score,
                "keyword_score": keyword_score,
                "ner_score": ner_score,
                "cos_score": cos_score,
                "keywords": keyword_result.get("keywords", []),
                "entities": doc_ner_chunks,
                "matched_keywords": keyword_result["matched_keywords"],
                "matched_ner": matched_ner,
            })
        # # Write ALL keywords in the database as CSV
        # with open("keyword_prevalence.csv", mode="w", newline="", encoding="utf-8-sig") as f:
        #     writer = csv.writer(f)
        #     writer.writerow(["keyword", "doc_count", "total_docs", "prevalence_pct"])
        #     writer.writerows(
        #         (kw, count, total_docs, round((count / total_docs) * 100, 2) if total_docs > 0 else 0.0)
        #         for kw, count in keyword_doc_counts.most_common()
        #     )

        # sort by score from match
        ranked_results.sort(key=lambda item: item["score"], reverse=True)
        # top_results = ranked_results[]
        bottom_results = ranked_results[-5:][::-1]

        # matched_doc_ids = [item["doc_id"] for item in top_results]
        # first_chunk_text = self._database.get_first_chunk_texts(matched_doc_ids)

        # for item in top_results:
        #     item["preview_text"] = first_chunk_text.get(item["doc_id"], "")

        return ranked_results, bottom_results