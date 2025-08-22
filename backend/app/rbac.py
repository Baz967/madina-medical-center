from fastapi import HTTPException, Depends
from .models import RoleEnum, role_permission, User
from sqlalchemy.orm import Session
from .db import get_db

PERMISSIONS = {
    "emr:view": [RoleEnum.admin, RoleEnum.doctor, RoleEnum.nurse, RoleEnum.patient],
    "emr:edit": [RoleEnum.admin, RoleEnum.doctor, RoleEnum.nurse],
    "emr:signoff": [RoleEnum.doctor],
    "appointments:book": [RoleEnum.patient, RoleEnum.frontdesk],
    "appointments:view": [RoleEnum.admin, RoleEnum.doctor, RoleEnum.frontdesk, RoleEnum.patient],
    "dashboard:view": [RoleEnum.admin, RoleEnum.hr, RoleEnum.doctor],
    "users:manage": [RoleEnum.admin],
    # Add more as needed
}

def require_permission(permission: str):
    def checker(current_user: User = Depends(lambda: ...)):
        allowed_roles = PERMISSIONS.get(permission, [])
        if current_user.role not in allowed_roles:
            raise HTTPException(status_code=403, detail="Insufficient permissions")
        return current_user
    return checker