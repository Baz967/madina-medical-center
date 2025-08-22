# Madina Medical Center Hospital Management System

## Prerequisites
- Docker & Docker Compose installed

## Local Deployment

```bash
git clone https://github.com/YOUR_ORG/madina-medical-center.git
cd madina-medical-center
cp .env.example .env # Edit as needed
docker-compose up --build
```

- Backend: http://localhost:8000
- Frontend: http://localhost:3000

## Add Logo
Place your logo file in `frontend/src/assets/logo.svg` to integrate into the header and login page.

## Production
- Set strong secrets in `.env`
- Restrict CORS origins in backend
- Use HTTPS and configure backups

## Low-Bandwidth Optimization
- Keep images and JS bundles small.
- Use server-side pagination for large lists.
- Avoid heavy frontend libraries.

## Arabic RTL
- Default language is Arabic, RTL is enabled.
- To switch languages, implement toggle in frontend.
