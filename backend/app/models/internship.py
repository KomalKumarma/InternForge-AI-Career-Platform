from sqlalchemy import Column, Integer, String, Text
from app.database import Base


class Internship(Base):
    __tablename__ = "internships"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    company = Column(String, nullable=True)
    description = Column(Text, nullable=True)
    required_skills = Column(Text, nullable=False)
    preferred_skills = Column(Text, nullable=True)
    domain = Column(String, nullable=True)
    location = Column(String, nullable=True)
    work_mode = Column(String, nullable=True)
    stipend = Column(String, nullable=True)
    duration = Column(String, nullable=True)
    education_requirements = Column(String, nullable=True)
    experience_requirements = Column(String, nullable=True)
    responsibilities = Column(Text, nullable=True)
    interview_process = Column(Text, nullable=True)
    status = Column(String, default="active", nullable=False)