from services.document_chunker import DocumentChunker
from services.keyword_extractor import KeywordExtractor
from services.vector_extractor import Vectorizer

class DataExtractor:
    """
    Interface managing the data extraction classes.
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