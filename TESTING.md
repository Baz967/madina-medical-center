# How to Test the Project

## 1. Start the stack

```bash
docker-compose up --build
```

## 2. Create admin user

```bash
docker-compose exec backend python app/create_admin.py
```

## 3. Register and Login (via API or UI)

- Use `/api/register` to create users (patients, doctors, etc).
- Use `/api/login` to get JWT token.
- Use the admin user:  
  - Email: `admin@madina.com`  
  - Password: `AAAaaa123`

## 4. Use the UI

- Login with any user.
- Navigate to:
  - `/dashboard` for KPIs
  - `/patients` for patient list
  - `/doctors` for doctor list
  - `/appointments` for booking
  - `/emr/:patientId` for viewing EMRs
  - `/emr-edit/:emrId` for advanced EMR editing

## 5. Test RBAC

- Try to access admin-only features (like dashboard) with a non-admin user (should be forbidden).
- Try to edit EMR as doctor/nurse, signoff as doctor.

## 6. Test EMR Editing & Versioning

- Edit a patient EMR multiple times, check version and edit history.
- Sign off an EMR with a doctor user.

## 7. Check the API

You can test endpoints with cURL, Postman, or the UI.  
Always send `Authorization: Bearer <JWT>` header.

## 8. Troubleshooting

- If you see errors, check logs with  
  `docker-compose logs backend`  
  `docker-compose logs frontend`
- Make sure database migrations ran (`Base.metadata.create_all(bind=engine)`).