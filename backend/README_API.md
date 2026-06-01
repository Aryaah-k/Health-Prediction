# API Documentation

Base URL:

```text
http://localhost:8000/api
```

## Patients

### List patients

```http
GET /api/patients/?page=1&search=jane
```

Returns paginated results:

```json
{
  "count": 1,
  "next": null,
  "previous": null,
  "results": [
    {
      "id": 1,
      "full_name": "Jane Doe",
      "date_of_birth": "1988-04-12",
      "email": "jane@example.com",
      "glucose": 96.0,
      "haemoglobin": 13.2,
      "cholesterol": 176.0,
      "remarks": "Healthy",
      "created_at": "2026-06-01T10:00:00Z",
      "updated_at": "2026-06-01T10:00:00Z"
    }
  ]
}
```

### Create patient

```http
POST /api/patients/
Content-Type: application/json
```

```json
{
  "full_name": "Jane Doe",
  "date_of_birth": "1988-04-12",
  "email": "jane@example.com",
  "glucose": 96,
  "haemoglobin": 13.2,
  "cholesterol": 176
}
```

The API automatically computes `remarks`.

### Retrieve patient

```http
GET /api/patients/1/
```

### Update patient

```http
PUT /api/patients/1/
Content-Type: application/json
```

### Delete patient

```http
DELETE /api/patients/1/
```

### Dashboard stats

```http
GET /api/patients/stats/
```

Returns totals, risk distribution, and recent patients.
