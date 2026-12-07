from sqlalchemy import Column, Integer, String, Text, ForeignKey, Boolean, DateTime, func, text
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base


class Resume(Base):
    __tablename__ = "resumes"

    id = Column(Integer, primary_key=True, index=True)
    filename = Column(String, nullable=False)
    file_path = Column(String, nullable=True)
    extracted_text = Column(Text, nullable=False)
    parsed_data = Column(Text, nullable=False)  # JSON string of structured extraction
    is_active = Column(Boolean, default=True, server_default=text("true"), nullable=False)
    uploaded_at = Column(DateTime, default=datetime.utcnow, server_default=func.now(), nullable=False)
    owner_id = Column(Integer, ForeignKey("users.id"), nullable=False)

    owner = relationship("User")