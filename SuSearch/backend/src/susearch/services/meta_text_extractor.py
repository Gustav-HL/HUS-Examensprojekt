import re
from pathlib import Path
from pypdf import PdfReader
from docx import Document

import nltk
from sumy.parsers.plaintext import PlaintextParser
from sumy.nlp.tokenizers import Tokenizer
from sumy.nlp.stemmers import Stemmer
from sumy.utils import get_stop_words
from sumy.summarizers.lex_rank import LexRankSummarizer
from sumy.summarizers.lsa import LsaSummarizer

class MetaTextExtractor:
    def __init__(self, language = "swedish"):

        # Install the required data package for the nltk that sumy uses
        try:
            nltk.data.find("tokenizers/punkt_tab")
        except LookupError:
            nltk.download("punkt_tab", quiet=True)

        self.language = language
        self.tokenizer = Tokenizer(language)
        self.stemmer = Stemmer(language)
        self.stop_words = get_stop_words(language)

    def extract_text(self, path) -> str:
        path = Path(path)

        suffix = path.suffix.lower()

        if suffix == ".pdf":
            reader = PdfReader(path)
            return "\n".join(page.extract_text() or " " for page in reader.pages)

        if suffix == ".docx":
            document = Document(str(path))
            return "\n".join(paragraph.text for paragraph in document.paragraphs)

        if suffix == ".txt":
            with open(path, "r", encoding="utf-8") as file:
                return file.read()

        raise ValueError(f"'{suffix}' is not supported :(")

    def extract_metadata(self, path) -> dict:
        path = Path(path)

        suffix = path.suffix.lower()

        data = {}

        if suffix == ".pdf":
            reader = PdfReader(path)
            metadata = reader.metadata #fetches metadata

            if metadata:
                data["title"] = metadata.title
                data["author"] = metadata.author
                data["creator"] = metadata.creator
                data["creation_date"] = str(metadata.creation_date)
                data["modification_date"] = str(metadata.modification_date)

        elif suffix == ".docx":
            document = Document(str(path))
            metadata = document.core_properties #fetches metadata
            
            data["title"] = metadata.title
            data["author"] = metadata.author
            data["creator"] = metadata.author
            data["creation_date"] = metadata.created
            data["modification_date"] = metadata.modified

        else:
            raise ValueError(f"'{suffix}' is not supported :(")
        
        return data
    
    def extract_preview(self, text: str):
        if not text or not text.strip():
            return ""

        cleaned_text = re.sub(r"\s+", " ", text[:20000]).strip()

        parser = PlaintextParser.from_string(cleaned_text, self.tokenizer)
        parsed_text = parser.parsed_text

        if not parsed_text.sentences:
            return cleaned_text[:240]

        summarizer = LexRankSummarizer(self.stemmer)
        summarizer.stop_words = self.stop_words

        summary_sentences = summarizer(parsed_text, sentences_count=3)

        preview = " ".join(str(s) for s in summary_sentences).strip()
        # print(preview)

        return preview if preview else cleaned_text[:240]
