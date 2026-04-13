from langchain_ollama import ChatOllama
from ai.vector import add_docs, search_docs, delete_vector_store
from langchain_core.prompts import ChatPromptTemplate
from ai.output import parser
import tempfile,os


llm = ChatOllama(
    # model="llama3.2:3b", 
    model="qwen2.5:1.5b",
    temperature=0.1,format="json")

def get_prompt()-> ChatPromptTemplate:
    prompt = ChatPromptTemplate(
        [
            ("system",'''
             You are a helpful assistant. Be concise and accurate. Context Delimited by triple backticks. ```{context}``` and question delimited by triple backticks.
             Output format provided.
             {format_instructions}
             '''),
            ("human","```{question}```")
        ]
    )
    prompt = prompt.partial(format_instructions=parser.get_format_instructions())
    return prompt


async def get_chain():
    prompt =  get_prompt()
    chain = prompt | llm | parser
    return chain

async def upload_docs(user_id: str, files: list):
    tmp_paths = []
    for file in files:
        suffix = os.path.splitext(file.filename)[1]
        with tempfile.NamedTemporaryFile(delete=False,suffix=suffix) as tmp:
            tmp.write(await file.read())
            tmp_path = tmp.name
            tmp_paths.append(tmp_path)
    result = await add_docs(user_id, tmp_paths)
    for path in tmp_paths:
        os.remove(path)
    return result




async def answer_question(user_id: str, question: str):
    try:
        search_results = await search_docs(user_id, question)
        if "error" in search_results:
            return search_results
        context = "\n".join([doc.page_content for doc in search_results])
        chain = await get_chain()
        response = chain.invoke({"context": context, "question": question})
        return response
    except Exception as e:
        return {"error": str(e)}


def delete_docs(user_id: str):
    result = delete_vector_store(user_id)
    return result