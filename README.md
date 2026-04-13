# 📄 DocQA — Ask Questions From Your Documents

A full-stack AI-powered Document Q&A application that lets users upload PDF/text documents and ask natural language questions about them. Built with **FastAPI**, **ChromaDB**, **Ollama**, and a **Next.js** frontend.

---

## 🚀 Features

- 📁 Upload PDF or text documents via the UI
- 🤖 Ask natural language questions about your document
- 🔍 Semantic search powered by ChromaDB vector store
- 🧠 Fully local LLM inference via Ollama (no API keys required)
- ⚡ Fast async backend with FastAPI
- 🖥️ Clean, responsive frontend with Next.js

---

## 🛠️ Tech Stack

| Layer       | Technology              |
|-------------|--------------------------|
| Frontend    | Next.js (React)          |
| Backend     | FastAPI (Python)         |
| Vector DB   | ChromaDB                 |
| LLM Runtime | Ollama (local inference) |
| Embeddings  | Ollama Embeddings        |

---

## 📁 Project Structure

```
docqa/
├── backend/
│   ├── main.py               # FastAPI app entry point
│   ├── routes/
│   │   ├── upload.py         # Document upload & ingestion
│   │   └── query.py          # Q&A endpoint
│   ├── services/
│   │   ├── vector_store.py   # ChromaDB logic
│   │   └── llm.py            # Ollama interaction
│   ├── utils/
│   │   └── pdf_parser.py     # PDF text extraction
│   └── requirements.txt
│
├── frontend/
│   ├── pages/
│   │   └── index.js          # Main UI page
│   ├── components/
│   │   ├── UploadForm.js
│   │   └── ChatBox.js
│   └── package.json
│
└── README.md
```

---

## ⚙️ Getting Started

### Prerequisites

- Python 3.9+
- Node.js 18+
- [Ollama](https://ollama.ai) installed and running locally

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/docqa.git
cd docqa
```

### 2. Backend Setup

```bash
cd backend

# Create and activate virtual environment
python -m venv venv
source venv/bin/activate      # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start the FastAPI server
uvicorn main:app --reload --port 8000
```

### 3. Pull Ollama Model

```bash
ollama pull qwen2.5:1.5b
```

### 4. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start the Next.js dev server
npm run dev
```

App will be running at `http://localhost:3000`

---

## 🔌 API Endpoints

| Method | Endpoint                        | Description                        |
|--------|---------------------------------|------------------------------------|
| POST   | `/user/{user_id}/upload/`       | Upload and ingest a document       |
| GET    | `/user/{user_id}/ask/`          | Ask a question about the document  |
| DELETE | `/user/{username}/delete`       | Delete a user's document data      |
| GET    | `/health`                       | Health check                       |

---

### 📤 Upload a Document

```bash
curl -X POST "http://localhost:8000/user/100/upload/" \
  -F "file=@sample.pdf"
```

---

### ❓ Ask a Question

```bash
curl -X GET "http://localhost:8000/user/100/ask/?question=what is the email and phone no of akash"
```

**Query Parameters:**

| Parameter  | Type   | Description                      |
|------------|--------|----------------------------------|
| `question` | string | Natural language question to ask |

**Example Response:**

```json
{
  "user_id": 100,
  "question": "what is the email and phone no of akash",
  "answer": "Akash's email is akash@example.com and phone number is 9876543210."
}
```

---

### 🗑️ Delete User Data

```bash
curl -X DELETE "http://localhost:8000/user/vishalfun/delete"
```

**Example Response:**

```json
{
  "message": "All documents for user 'vishalfun' have been deleted successfully."
}
```

---

## 🧠 How It Works

```
User uploads PDF
      ↓
Text extracted from PDF
      ↓
Text split into chunks
      ↓
Chunks embedded via Ollama Embeddings
      ↓
Embeddings stored in ChromaDB
      ↓
User asks a question
      ↓
Question embedded → Similarity search in ChromaDB
      ↓
Top relevant chunks retrieved
      ↓
Chunks + question sent to Ollama LLM
      ↓
Answer returned to user
```

---

## 📦 Requirements

### Backend (`requirements.txt`)

```
fastapi
uvicorn
chromadb
langchain
langchain-community
pypdf
python-multipart
ollama
```

### Frontend (`package.json` key deps)

```
next
react
react-dom
axios
```

---

## 🔧 Environment Variables

Create a `.env` file in the `backend/` directory:

```env
MODEL_NAME=qwen2.5:1.5b
TEMPERATURE=0.1
CHROMA_DB_DIR=./chroma_db
CHUNK_SIZE=1000
CHUNK_OVERLAP=200
VECTOR_SEARCH_K=5
```

| Variable | Description | Default |
|---|---|---|
| `MODEL_NAME` | Ollama model to use for inference | `qwen2.5:1.5b` |
| `TEMPERATURE` | LLM response creativity (0 = deterministic) | `0.1` |
| `CHROMA_DB_DIR` | Directory to persist ChromaDB vector store | `./chroma_db` |
| `CHUNK_SIZE` | Number of characters per document chunk | `1000` |
| `CHUNK_OVERLAP` | Overlap between chunks to preserve context | `200` |
| `VECTOR_SEARCH_K` | Number of top chunks retrieved per query | `5` |

> ℹ️ Copy `.env.example` and fill in your values.

---

## 📸 Screenshots

> _Add screenshots of the upload UI and Q&A chat interface here_

---

## 🙋‍♂️ Author

**Vishal**
Senior Software Engineer | Python Backend & AI/LLM Development
[GitHub](https://github.com/your-username) • [LinkedIn](https://linkedin.com/in/your-profile)

---

## 📜 License

This project is licensed under the MIT License.
