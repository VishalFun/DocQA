from fastapi import APIRouter
from typing import List
from fastapi import UploadFile, File
from ai.llm import upload_docs,answer_question,delete_docs
from . import schema

router = APIRouter()


@router.post("/{user_id}/upload/",description="Upload multiple documents (PDFs) for a specific user.",response_model=schema.QuestionRequest)
async def uploadDocs(user_id: str, files: List[UploadFile] = File(...,description="Upload multiple documents (PDFs).")):
    result = await upload_docs(user_id, files)
    if 'error' in result:
        return schema.QuestionRequest(status=False, data={"message": result['error']}, code=500)
    return schema.QuestionRequest(status=True, data={"message": result['message']}, code=200)

@router.get("/{user_id}/ask/",description="Ask a question based on the uploaded documents for a specific user.",response_model=schema.QuestionRequest)
async def ask_question(user_id: str, question: str):
    response = await answer_question(user_id, question)
    if 'error' in response:
        return schema.QuestionRequest(status=False, data={"message": response['error']}, code=500)
    return schema.QuestionRequest(status=True, data={"message": response.answer_text}, code=200)

@router.delete("/{user_id}/delete/",response_model=schema.QuestionRequest,description="Delete all uploaded documents for a specific user.")
async def delete_collection(user_id: str):
    response = await delete_docs(user_id)
    if 'error' in response:
        return schema.QuestionRequest(status=False, data={"message": response['error']}, code=500)
    return schema.QuestionRequest(status=True, data={"message": response['message']}, code=200)