import datetime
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
from datetime import datetime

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

    def clean_text(self, text) -> str:
        """Remove unnecessary characters, icons or custom fonts from text.
        
            Args:
                text(str): The raw text extracted from document.
            Reutrns:
                (str): The same text with characters removed.
        """
        text = re.sub(r"[\uE000-\uF8FF]", "", text)
        text = re.sub(r"[ \t]{2,}", " ", text)
        
        return text.strip()
    
    def extract_text(self, path) -> str:
        path = Path(path)

        suffix = path.suffix.lower()

        if suffix == ".pdf":
            reader = PdfReader(path)
            text = "\n".join(page.extract_text() or " " for page in reader.pages)
        elif suffix == ".docx":
            document = Document(str(path))
            text = "\n".join(paragraph.text for paragraph in document.paragraphs)
        elif suffix == ".txt":
            with open(path, "r", encoding="utf-8-sig") as file:
                text = file.read()
        else:
            raise ValueError(f"'{suffix}' is not supported :(")

        return self.clean_text(text)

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
            
            data["title"] = metadata.title or path.stem
            data["author"] = metadata.author
            data["creator"] = metadata.author
            data["creation_date"] = str(metadata.created) if metadata.created else None
            data["modification_date"] = str(metadata.modified) if metadata.modified else None

        elif suffix == ".txt":
            stat = path.stat()

            data["title"] = path.stem
            data["author"] = None
            data["creator"] = None
            data["creation_date"] = str(datetime.fromtimestamp(stat.st_ctime))
            data["modification_date"] = str(datetime.fromtimestamp(stat.st_mtime))

        else:
            raise ValueError(f"'{suffix}' is not supported :(")
        
        return data


    
    def extract_preview(self, text: str, max_chars: int = 1600):
        """
        Extract a preview text using sumy module. 
        The sentences has to go though several checks so that poor quality text should not be able to be shown.

            Args:
                text(str): A raw text extracted from a document
                max_chars(int): A limiter for how many characters the sumary text can be
        """
        if not text or not text.strip():
            return ""

        cleaned_text = re.sub(r"\n{2,}", ". ", text[:20000])
        cleaned_text = re.sub(r"\s+", " ", cleaned_text).strip()

        parser = PlaintextParser.from_string(cleaned_text, self.tokenizer)
        parsed_text = parser.document

        if not parsed_text.sentences:
            return cleaned_text[:max_chars]

        summarizer = LexRankSummarizer(self.stemmer)
        summarizer.stop_words = self.stop_words

        # Summarize the text and return 8 sentences
        summary_sentences = summarizer(parsed_text, sentences_count=20)

        return self.check_sentence(summary_sentences, max_chars) or cleaned_text[:max_chars]

    def check_sentence(self, summary_sentences, max_chars):
        # FIlter out poor start phrases 
        junk_phrases = (
            "do not use regular images",
            "note: footer",
            "bildhantering ibland när en ny bild",
            "den ligger också på hut skånes",
            "page 6 of 13",
        )

        acceptable_sentences = []
        seen_words = []

        for sentence in summary_sentences:
            str_sentence = str(sentence).strip()
            lowercase_sentence = str_sentence.lower()

            # Skip sentences if junk phrases are in that sentence
            if any(phrase in lowercase_sentence for phrase in junk_phrases):
                continue

            filtered_words = set(re.findall(r"\w{3,}", lowercase_sentence))

            # Check Duplicates
            if filtered_words and any(len(filtered_words & previous) / len(filtered_words | previous) > 0.45 for previous in seen_words):
                continue

            # Check if a sentence starts with emails or websites
            if str_sentence.count("@") >= 2 or "http" in lowercase_sentence:
                continue

            # Check if the sentence is to short or long
            if not (40 <= len(str_sentence) <= 280):
                continue

            # Check if the sentence is mainly letters and not random characters or numbers
            if sum(character.isalpha() for character in str_sentence) / len(str_sentence) <= 0.78:
                continue

            # Only append a sentence when it has passed all checks
            acceptable_sentences.append(str_sentence)
            seen_words.append(filtered_words)

            # When there are 4 acceptable sentences exit the loop
            if len(acceptable_sentences) == 8:
                break

        if acceptable_sentences:
            preview = " ".join(acceptable_sentences).strip()

        elif summary_sentences:
            preview = str(summary_sentences[0]).strip()

        else:
            preview = ""

        if len(preview) > max_chars:
            return preview[:max_chars].rsplit(" ", 1)[0]
        
        return preview