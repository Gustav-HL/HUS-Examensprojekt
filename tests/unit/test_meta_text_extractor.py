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
        name=path.name,
        path=path,
        folder_elements=[],
        raw_text=text,
        keywords=[],
        metadata=extractor.extract_metadata(path),
    )

def build_doc(extractor, path, with_metadata=False):
    return Document(
        name=path.name,
        path=path,
        folder_elements=[],
        raw_text=extractor.extract_text(path),
        keywords=[],
        metadata=extractor.extract_metadata(path) if with_metadata else None,
    )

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

def test_extract_metadata_txt(extractor):
    metadata = extractor.extract_metadata(DATA_DIR / "exTxt.txt")

    assert set(metadata) == METADATA_KEYS
    assert metadata["title"] == "exTxt"
    assert metadata["author"] is None
    assert metadata["creator"] is None
    assert isinstance(metadata["creation_date"], str)
    assert isinstance(metadata["modification_date"], str)

def test_extract_metadata_pdf(extractor):
    metadata = extractor.extract_metadata(DATA_DIR / "exPdf.pdf")
    print(extractor.extract_metadata(DATA_DIR / "exPdf.pdf"))

    assert set(metadata) == METADATA_KEYS
    assert metadata["title"] == "exPdf"
    assert metadata["author"] == "John Doe"
    assert metadata["creator"] == "PDF Creator"
    assert isinstance(metadata["creation_date"], str)
    assert isinstance(metadata["modification_date"], str)

def test_extract_metadata_docx(extractor):
    metadata = extractor.extract_metadata(DATA_DIR / "exDoc.docx")

    assert set(metadata) == METADATA_KEYS
    assert metadata["title"] == "exDoc"
    assert metadata["author"] == "Jane Doe"
    assert metadata["creator"] == "Jane Doe"
    assert isinstance(metadata["creation_date"], str)
    assert isinstance(metadata["modification_date"], str)
