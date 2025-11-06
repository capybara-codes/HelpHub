from motor.motor_asyncio import AsyncIOMotorClient
import os

MONGO_DETAILS = os.getenv("MONGO_URL", "mongodb://localhost:27017")

client = AsyncIOMotorClient(MONGO_DETAILS)
database = client.study_platform

courses_collection = database.get_collection("courses")
materials_collection = database.get_collection("materials")
questions_collection = database.get_collection("questions")
sessions_collection = database.get_collection("sessions")