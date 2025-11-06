from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from models import CourseModel, StudyMaterialModel, QuestionModel, AnswerModel, StudySessionModel
from database import courses_collection, materials_collection, questions_collection, sessions_collection
from bson import ObjectId
from typing import List
from datetime import datetime

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def serialize_doc(doc):
    if doc and "_id" in doc:
        doc["_id"] = str(doc["_id"])
    return doc

@app.get("/")
async def root():
    return {"message": "Study Platform API"}

@app.post("/courses", response_model=CourseModel)
async def create_course(course: CourseModel):
    course_dict = course.dict(by_alias=True, exclude={"id"})
    result = await courses_collection.insert_one(course_dict)
    created_course = await courses_collection.find_one({"_id": result.inserted_id})
    return serialize_doc(created_course)

@app.get("/courses", response_model=List[CourseModel])
async def get_courses():
    courses = []
    async for course in courses_collection.find():
        courses.append(serialize_doc(course))
    return courses

@app.get("/courses/{course_id}", response_model=CourseModel)
async def get_course(course_id: str):
    course = await courses_collection.find_one({"_id": ObjectId(course_id)})
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    return serialize_doc(course)

@app.post("/materials", response_model=StudyMaterialModel)
async def create_material(material: StudyMaterialModel):
    material_dict = material.dict(by_alias=True, exclude={"id"})
    result = await materials_collection.insert_one(material_dict)
    created_material = await materials_collection.find_one({"_id": result.inserted_id})
    return serialize_doc(created_material)

@app.get("/materials/{course_id}", response_model=List[StudyMaterialModel])
async def get_materials(course_id: str):
    materials = []
    async for material in materials_collection.find({"course_id": course_id}):
        materials.append(serialize_doc(material))
    return materials

@app.delete("/materials/{material_id}")
async def delete_material(material_id: str):
    result = await materials_collection.delete_one({"_id": ObjectId(material_id)})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Material not found")
    return {"message": "Material deleted"}

@app.post("/questions", response_model=QuestionModel)
async def create_question(question: QuestionModel):
    question_dict = question.dict(by_alias=True, exclude={"id"})
    result = await questions_collection.insert_one(question_dict)
    created_question = await questions_collection.find_one({"_id": result.inserted_id})
    return serialize_doc(created_question)

@app.get("/questions/{course_id}", response_model=List[QuestionModel])
async def get_questions(course_id: str):
    questions = []
    async for question in questions_collection.find({"course_id": course_id}):
        questions.append(serialize_doc(question))
    return questions

@app.post("/questions/{question_id}/answers")
async def add_answer(question_id: str, answer: AnswerModel):
    answer_dict = answer.dict()
    result = await questions_collection.update_one(
        {"_id": ObjectId(question_id)},
        {"$push": {"answers": answer_dict}}
    )
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Question not found")
    return {"message": "Answer added"}

@app.post("/sessions", response_model=StudySessionModel)
async def create_session(session: StudySessionModel):
    session_dict = session.dict(by_alias=True, exclude={"id"})
    result = await sessions_collection.insert_one(session_dict)
    created_session = await sessions_collection.find_one({"_id": result.inserted_id})
    return serialize_doc(created_session)

@app.get("/sessions", response_model=List[StudySessionModel])
async def get_sessions():
    sessions = []
    async for session in sessions_collection.find({"is_active": True}):
        sessions.append(serialize_doc(session))
    return sessions

@app.post("/sessions/{session_id}/join")
async def join_session(session_id: str, participant: dict):
    result = await sessions_collection.update_one(
        {"_id": ObjectId(session_id)},
        {"$addToSet": {"participants": participant["name"]}}
    )
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Session not found")
    return {"message": "Joined session"}

@app.delete("/sessions/{session_id}")
async def end_session(session_id: str):
    result = await sessions_collection.update_one(
        {"_id": ObjectId(session_id)},
        {"$set": {"is_active": False}}
    )
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Session not found")
    return {"message": "Session ended"}



