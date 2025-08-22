from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Boolean, Enum, JSON, Table
from sqlalchemy.orm import relationship, declarative_base
import enum

Base = declarative_base()

class RoleEnum(str, enum.Enum):
    admin = "admin"
    doctor = "doctor"
    nurse = "nurse"
    frontdesk = "frontdesk"
    patient = "patient"
    hr = "hr"

role_permission = Table(
    "role_permission",
    Base.metadata,
    Column("role", Enum(RoleEnum), primary_key=True),
    Column("permission", String, primary_key=True)
)

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True)
    email = Column(String, unique=True, index=True, nullable=False)
    phone = Column(String, unique=True, index=True, nullable=True)
    password_hash = Column(String, nullable=False)
    role = Column(Enum(RoleEnum), nullable=False, default=RoleEnum.patient)
    is_active = Column(Boolean, default=True)

class Appointment(Base):
    __tablename__ = "appointments"
    id = Column(Integer, primary_key=True)
    patient_id = Column(Integer, ForeignKey("users.id"))
    doctor_id = Column(Integer, ForeignKey("users.id"))
    start_time = Column(DateTime, nullable=False)
    end_time = Column(DateTime, nullable=False)
    status = Column(String, default="scheduled")
    notes = Column(String)
    patient = relationship("User", foreign_keys=[patient_id])
    doctor = relationship("User", foreign_keys=[doctor_id])

class EMR(Base):
    __tablename__ = "emr"
    id = Column(Integer, primary_key=True)
    patient_id = Column(Integer, ForeignKey("users.id"))
    doctor_id = Column(Integer, ForeignKey("users.id"))
    created_at = Column(DateTime)
    updated_at = Column(DateTime)
    data = Column(JSON)  # e.g., {"diagnosis": "...", "notes": "..."}
    version = Column(Integer, default=1)
    signed_off = Column(Boolean, default=False)
    signed_by = Column(Integer, ForeignKey("users.id"), nullable=True)
    edit_history = Column(JSON)  # list of changes
    patient = relationship("User", foreign_keys=[patient_id])
    doctor = relationship("User", foreign_keys=[doctor_id])