from app.db import get_db, engine
from app.models import User, RoleEnum
from app.auth import hash_password
from sqlalchemy.orm import Session

def create_admin():
    db = next(get_db())
    email = "admin@madina.com"
    password = "AAAaaa123"
    exists = db.query(User).filter(User.email == email).first()
    if exists:
        print("Admin user already exists.")
        return
    admin = User(
        email=email,
        password_hash=hash_password(password),
        role=RoleEnum.admin
    )
    db.add(admin)
    db.commit()
    print("Admin user created:", email)

if __name__ == "__main__":
    create_admin()