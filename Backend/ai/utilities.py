from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from config import settings


def load_and_split_pdf(file_path: str):
    pdfLoaded = PyPDFLoader(file_path)
    pages = pdfLoaded.load()

    chunk = RecursiveCharacterTextSplitter(chunk_size=settings.CHUNK_SIZE, chunk_overlap=settings.CHUNK_OVERLAP,separators=["\n\n", "\n", " ", ""],length_function=len,is_separator_regex=False)
    pages = chunk.split_documents(pages)
    return pages

