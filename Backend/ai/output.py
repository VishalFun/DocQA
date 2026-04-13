from pydantic import BaseModel,Field
from langchain_core.output_parsers import PydanticOutputParser

class Output(BaseModel):
    answer_text: str | None = Field(description="The answer to the question based on the provided context.")
    steps_think: str | None = Field(description="The reasoning steps taken to arrive at the answer, if applicable.")
    confidence: str | None = Field(description="Confidence level of the answer, if provided by the model. This can be a qualitative description (e.g., 'high', 'medium', 'low') or a numerical score.")

parser = PydanticOutputParser(pydantic_object=Output)