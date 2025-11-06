from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime
from bson import ObjectId

class PyObjectId(ObjectId):
    @classmethod
    def __get_validators__(cls):
        yield cls.validate

    @classmethod
    def validate(cls, v):
        if not ObjectId.is_valid(v):
            raise ValueError("Invalid objectid")
        return ObjectId(v)

    @classmethod
    def __get_pydantic_json_schema__(cls, core_schema, handler):
        return {"type": "string"}

class CourseModel(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    name: str
    code: str
    description: str

    model_config = {
        "populate_by_name": True,
        "arbitrary_types_allowed": True,
        "json_encoders": {ObjectId: str}
    }

class StudyMaterialModel(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    course_id: str
    title: str
    content: str
    file_url: Optional[str] = None
    uploaded_by: str
    created_at: datetime = Field(default_factory=datetime.utcnow)

    model_config = {
        "populate_by_name": True,
        "arbitrary_types_allowed": True,
        "json_encoders": {ObjectId: str}
    }

class AnswerModel(BaseModel):
    id: str = Field(default_factory=lambda: str(ObjectId()))
    content: str
    author: str
    created_at: datetime = Field(default_factory=datetime.utcnow)

class QuestionModel(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    course_id: str
    title: str
    content: str
    author: str
    answers: List[AnswerModel] = []
    created_at: datetime = Field(default_factory=datetime.utcnow)

    model_config = {
        "populate_by_name": True,
        "arbitrary_types_allowed": True,
        "json_encoders": {ObjectId: str}
    }

class StudySessionModel(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    title: str
    host: str
    participants: List[str] = []
    pomodoro_duration: int = 25
    break_duration: int = 5
    is_active: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)

    model_config = {
        "populate_by_name": True,
        "arbitrary_types_allowed": True,
        "json_encoders": {ObjectId: str}
    }