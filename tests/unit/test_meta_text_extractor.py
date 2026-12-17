from pathlib import Path

import pytest

from services.meta_text_extractor import MetaTextExtractor
from models.document import Document

DATA_DIR = Path(__file__).parent.parent / "data"
METADATA_KEYS = {"title", "author", "creator", "creation_date", "modification_date"}

@pytest.fixture(scope="session")
def extractor():
    return MetaTextExtractor("swedish")

@pytest.fixture(params=["exPdf.pdf", "exTxt.txt", "exDocx.docx"])
def doc(request, extractor):
    path = DATA_DIR / request.param
    text = extractor.extract_text(path)
    return Document(
        name=path.stem,
        path=path,
        folder_elements=[],
        raw_text=text,
        keywords=[],
        metadata=extractor.extract_metadata(path),
    )

def build_doc(extractor, path, with_metadata=False):
    return Document(
        name=path.stem,
        path=path,
        folder_elements=[],
        raw_text=extractor.extract_text(path),
        keywords=[],
        metadata=extractor.extract_metadata(path) if with_metadata else None,
    )


''' Extract text '''

def test_extract_text_txt(extractor):
    doc = build_doc(extractor, DATA_DIR / "exTxt.txt")
    assert doc.raw_text == "This is a text about sustainable development in a txt-file."

def test_extract_text_pdf(extractor):
    doc = build_doc(extractor, DATA_DIR / "exPdf.pdf")
    text = "".join(doc.raw_text.split())
    assert text == "Thisisatextaboutsustainabledevelopmentinapdf-file."

def test_extract_text_docx(extractor):
    doc = build_doc(extractor, DATA_DIR / "exDocx.docx")
    assert doc.raw_text == "This is a text about sustainable development in a docx-file."


''' Extract title '''

def test_extract_title_txt(extractor):
    metadata = extractor.extract_metadata(DATA_DIR / "exTxt.txt")

    assert set(metadata) == METADATA_KEYS
    assert metadata["title"] == "exTxt"

def test_extract_title_pdf(extractor):
    metadata = extractor.extract_metadata(DATA_DIR / "exPdf.pdf")

    assert set(metadata) == METADATA_KEYS
    assert metadata["title"] == "exPdf"

def test_extract_title_docx(extractor):
    metadata = extractor.extract_metadata(DATA_DIR / "wordWithTitle.docx")

    assert set(metadata) == METADATA_KEYS
    assert metadata["title"] == "wordWithTitle"


''' Extract dates '''

def test_extract_dates_txt(extractor):
    metadata = extractor.extract_metadata(DATA_DIR / "exTxt.txt")
    assert set(metadata) == METADATA_KEYS

    assert isinstance(metadata["creation_date"], str)
    assert isinstance(metadata["modification_date"], str)

def test_extract_dates_pdf(extractor):
    metadata = extractor.extract_metadata(DATA_DIR / "exPdf.pdf")
    assert set(metadata) == METADATA_KEYS

    assert isinstance(metadata["creation_date"], str)
    assert isinstance(metadata["modification_date"], str)

def test_extract_dates_word(extractor):
    metadata = extractor.extract_metadata(DATA_DIR / "wordWithAuthor.docx")
    assert set(metadata) == METADATA_KEYS

    assert isinstance(metadata["creation_date"], str)
    assert isinstance(metadata["modification_date"], str)


''' Extract authors '''

def test_extract_metadata_docx_no_author(extractor):
    metadata = extractor.extract_metadata(DATA_DIR / "exDocx.docx")

    assert set(metadata) == METADATA_KEYS
    assert metadata["author"] == ""
    assert metadata["creator"] == ""

def test_extract_author_docx(extractor):
    metadata = extractor.extract_metadata(DATA_DIR / "wordWithAuthor.docx")
    assert set(metadata) == METADATA_KEYS
    assert metadata["author"] == "Jane Doe"

def test_extract_author_pdf(extractor):
    metadata = extractor.extract_metadata(DATA_DIR / "pdfWithAuthor.pdf")
    assert set(metadata) == METADATA_KEYS
    assert metadata["author"] == "John Doe"
