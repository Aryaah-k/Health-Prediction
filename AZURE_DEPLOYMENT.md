# Azure Deployment Guide

This project is split into a Django REST API and a Vite React frontend. For production, deploy the backend to Azure App Service and the database to Azure PostgreSQL Flexible Server. The frontend can be deployed to Azure Static Web Apps or served from a separate App Service.

## 1. Azure PostgreSQL Flexible Server

Create the database:

```bash
az postgres flexible-server create \
  --resource-group <resource-group> \
  --name <postgres-server-name> \
  --location <region> \
  --admin-user <admin-user> \
  --admin-password <strong-password> \
  --sku-name Standard_B1ms \
  --tier Burstable \
  --storage-size 32

az postgres flexible-server db create \
  --resource-group <resource-group> \
  --server-name <postgres-server-name> \
  --database-name health_prediction
```

Allow App Service networking through the Azure portal or with firewall rules. Keep SSL required.

## 2. Backend App Service

Create the web app:

```bash
az appservice plan create \
  --resource-group <resource-group> \
  --name health-prediction-plan \
  --is-linux \
  --sku B1

az webapp create \
  --resource-group <resource-group> \
  --plan health-prediction-plan \
  --name <backend-app-name> \
  --runtime "PYTHON:3.11"
```

Configure startup command:

```bash
az webapp config set \
  --resource-group <resource-group> \
  --name <backend-app-name> \
  --startup-file "bash startup.sh"
```

Set environment variables:

```bash
az webapp config appsettings set \
  --resource-group <resource-group> \
  --name <backend-app-name> \
  --settings \
  DEBUG=False \
  SECRET_KEY="<long-random-secret>" \
  ALLOWED_HOSTS="<backend-app-name>.azurewebsites.net" \
  CORS_ALLOWED_ORIGINS="https://<frontend-host>" \
  CSRF_TRUSTED_ORIGINS="https://<frontend-host>" \
  DATABASE_URL="postgres://<user>:<password>@<server>.postgres.database.azure.com:5432/health_prediction?sslmode=require" \
  DB_SSL_REQUIRE=True \
  SECURE_SSL_REDIRECT=True
```

Deploy from the `backend` folder:

```bash
az webapp up \
  --resource-group <resource-group> \
  --name <backend-app-name> \
  --runtime "PYTHON:3.11"
```

Azure will install `backend/requirements.txt`, run migrations through `startup.sh`, collect static files, and serve with Gunicorn.

## 3. Frontend Deployment

Create `frontend/.env.production`:

```env
VITE_API_BASE_URL=https://<backend-app-name>.azurewebsites.net/api
```

Build locally or in CI:

```bash
cd frontend
npm ci
npm run build
```

Deploy `frontend/dist` to Azure Static Web Apps, Azure Storage Static Website, or a Node App Service. For Static Web Apps:

```bash
az staticwebapp create \
  --resource-group <resource-group> \
  --name <frontend-app-name> \
  --source https://github.com/<org>/<repo> \
  --location <region> \
  --branch main \
  --app-location frontend \
  --output-location dist \
  --login-with-github
```

## 4. Production Checklist

- Use a strong `SECRET_KEY`.
- Set `DEBUG=False`.
- Restrict `ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS`, and `CSRF_TRUSTED_ORIGINS`.
- Require PostgreSQL SSL.
- Run `python patients/train_model.py` before packaging if you want to ship a trained `.joblib` model.
- Use Azure App Insights or log streaming for monitoring.
- Keep database credentials in App Service settings or Key Vault, never in source control.
