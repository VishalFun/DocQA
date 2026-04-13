from langchain_ollama.embeddings import OllamaEmbeddings
from langchain_chroma import Chroma
import chromadb
from config import settings
from ai.utilities import load_and_split_pdf


embeddings = OllamaEmbeddings(model="nomic-embed-text:latest")
client = chromadb.PersistentClient(path=settings.CHROMA_DB_DIR)

async def get_vector_store(user_id: str):
    db = Chroma(embedding_function=embeddings,collection_name=f"docqa_{user_id}", persist_directory=settings.CHROMA_DB_DIR,client=client)
    return db

async def add_docs(user_id: str, docs: list):
    try:    
        db = await get_vector_store(user_id)
        processed_docs = []
        for doc in docs:
            docprocessed = load_and_split_pdf(doc)
            processed_docs.extend(docprocessed)
        db.add_documents(documents=processed_docs)
        return {"message": f"Uploaded {len(processed_docs)} documents {user_id}."}
    except Exception as e:
        return {"error": str(e)}

async def delete_docs(user_id: str):
    try:
        db = get_vector_store(user_id)
        await db.delete_collection()
        return {"message": f"Deleted documents for user {user_id}."}
    except Exception as e:
        return {"error": str(e)}    

async def search_docs(user_id: str, query: str):
    try:
        db = await get_vector_store(user_id)
        search_results = await db.asimilarity_search(query=query, k=settings.VECTOR_SEARCH_K)
        return search_results
    except Exception as e:
        return {"error": str(e)}
    
async def delete_vector_store(user_id: str):
    try:
        db = client.delete_collection(name=f"docqa_{user_id}")
        return {"message": f"Deleted vector store for user {user_id}."}
    except Exception as e:
        return {"error": str(e)}