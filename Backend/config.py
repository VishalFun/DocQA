from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    MODEL_NAME: str
    TEMPERATURE: float
    CHROMA_DB_DIR: str
    CHUNK_SIZE: int
    CHUNK_OVERLAP: int
    VECTOR_SEARCH_K: int


    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"


settings = Settings()
        