from fastapi import FastAPI
from chat.chat import router as chat_router
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI()
app.include_router(chat_router, prefix="/user")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for simplicity
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def read_root():
    return {"message": "Welcome to the Document QA API. Use the /user/upload endpoint to upload documents and /user/ask to ask questions based on those documents."}

