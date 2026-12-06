from langchain_text_splitters import RecursiveCharacterTextSplitter

class DocumentChunker:
    def __init__(self, raw_text: str, document_name: str):
        self.raw_text = raw_text
        self.document_name = document_name
        self.text_splitter = RecursiveCharacterTextSplitter(
            chunk_size = 1200,
            chunk_overlap= 200,
            length_function = len,
        )

    def chunk_document(self) -> str:
        """
        Call RecursiveCharacterTextSplitter module and use the function split_text() to split large texts into smaller parts

            Returns:    
                (str): The text split into sizable chunks around 400 words
        """
        return self.text_splitter.split_text(self.raw_text) 
