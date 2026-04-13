from pydantic import BaseModel

class QuestionRequest(BaseModel):
    status: bool = True
    data: dict
    code: int = 200