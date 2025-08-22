from fastapi import Query

# List users by role
@app.get("/api/users")
def get_users(role: str = Query(None), db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    query = db.query(User)
    if role:
        query = query.filter(User.role == role)
    return query.all()

# EMR advanced editing (update)
class EMRUpdate(BaseModel):
    data: dict

@app.put("/api/emr/{emr_id}", dependencies=[Depends(require_permission("emr:edit"))])
def update_emr(emr_id: int, emr_update: EMRUpdate, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    emr = db.query(EMR).filter_by(id=emr_id).first()
    if not emr:
        raise HTTPException(status_code=404, detail="EMR not found")
    old_data = emr.data.copy()
    emr.data = emr_update.data
    emr.version += 1
    # Log the change to edit_history
    history = emr.edit_history or []
    history.append({"edited_by": current_user.id, "timestamp": datetime.utcnow().isoformat(), "old_data": old_data, "new_data": emr_update.data})
    emr.edit_history = history
    db.commit()
    db.refresh(emr)
    return emr