# Health Prediction System

A production-ready full stack health prediction application for managing patient records and generating AI-assisted health risk remarks from glucose, haemoglobin, and cholesterol values.

## Folder Structure

```text
Health-Prediction/
├── backend/
│   ├── backend/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── asgi.py
│   │   └── wsgi.py
│   ├── patients/
│   │   ├── migrations/
│   │   ├── ml_models/
│   │   ├── admin.py
│   │   ├── apps.py
│   │   ├── ml_service.py
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── train_model.py
│   │   ├── urls.py
│   │   └── views.py
│   ├── manage.py
│   ├── requirements.txt
│   └── startup.sh
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── package.json
│   └── vite.config.js
├── AZURE_DEPLOYMENT.md
└── README.md
```

## Features

- Patient CRUD APIs and responsive admin UI.
- Search patients by name or email.
- Paginated patient list.
- Duplicate email prevention.
- Date, email, required, and numeric validation on backend and frontend.
- Automatic ML health remark generation on create and update.
- Dashboard cards, recent patients, risk distribution chart, and patient statistics chart.
- Secure environment-based configuration for local and Azure production deployments.

## Backend Implementation

The Django REST API lives in `backend/`.

Important files:

- `backend/patients/models.py`: `Patient` database model.
- `backend/patients/serializers.py`: validation and automatic prediction before save.
- `backend/patients/views.py`: CRUD viewset plus `/api/patients/stats/`.
- `backend/patients/ml_service.py`: loads the Joblib model and falls back to clinical threshold rules.
- `backend/patients/train_model.py`: trains a Scikit-learn Random Forest model.
- `backend/backend/settings.py`: PostgreSQL, CORS, DRF, static files, and production security settings.

### Backend Setup

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
python manage.py migrate
python patients/train_model.py
python manage.py runserver
```

PostgreSQL must be running and match `backend/.env`. You can also set `DATABASE_URL` instead of individual PostgreSQL variables.

### API Endpoints

```text
GET    /api/patients/
GET    /api/patients/{id}/
POST   /api/patients/
PUT    /api/patients/{id}/
DELETE /api/patients/{id}/
GET    /api/patients/stats/
```

Full request and response examples are in `backend/README_API.md`.

## Frontend Implementation

The React Vite app lives in `frontend/`.

Important files:

- `frontend/src/pages/Dashboard.jsx`: analytics dashboard and Chart.js charts.
- `frontend/src/pages/PatientManagement.jsx`: CRUD workflow.
- `frontend/src/components/PatientForm.jsx`: React Hook Form and Yup validation.
- `frontend/src/components/PatientTable.jsx`: responsive records table.
- `frontend/src/services/patientService.js`: Axios API integration.

### Frontend Setup

```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

Open `http://localhost:5173`.

## ML Model Integration

The prediction service accepts:

- `glucose`
- `haemoglobin`
- `cholesterol`

Possible outputs:

- `Healthy`
- `Diabetes Risk`
- `Prediabetes Risk`
- `High Cholesterol Risk`
- `Anemia Risk`
- `Needs Medical Consultation`

Train the model:

```bash
cd backend
python patients/train_model.py
```

The trained model is saved at `backend/patients/ml_models/health_model.joblib`. This generated model file is ignored by git. If it is absent, `ml_service.py` uses a deterministic fallback so the API still works in development and production.

## Environment Variables

Backend:

```env
DEBUG=False
SECRET_KEY=replace-with-a-long-random-secret
ALLOWED_HOSTS=localhost,127.0.0.1
CORS_ALLOWED_ORIGINS=http://localhost:5173
CSRF_TRUSTED_ORIGINS=http://localhost:5173
USE_SQLITE=True
DATABASE_URL=postgres://user:password@host:5432/health_prediction?sslmode=require
DB_SSL_REQUIRE=True
```

Frontend:

```env
VITE_API_BASE_URL=http://localhost:8000/api
```

## Azure Deployment

See `AZURE_DEPLOYMENT.md` for Azure App Service, Azure PostgreSQL Flexible Server, environment variables, static files, and build/deployment commands.

## Project Screenshots

Add screenshots here after running the app:

```text
docs/screenshots/dashboard.png
docs/screenshots/patient-management.png
```

## Notes

This app provides prediction support for administrative workflows and is not a medical diagnosis tool. Clinical use should be reviewed by qualified healthcare professionals.
