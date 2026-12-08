# Farmacia Jesús API

Backend for a pharmacy: medicine catalog, price quotes and customer requests, with image uploads to Cloudinary. The API also serves the compiled frontend, so one process hosts both the site and its endpoints.

**Live demo:** [arturoalvarez.servehalflife.com:8082](http://arturoalvarez.servehalflife.com:8082/)

## Stack

- **Flask 2** — REST API
- **MongoDB Atlas + Flask-PyMongo** — data storage
- **Cloudinary** — image uploads
- **python-decouple** — environment configuration
- **Gunicorn** — production server

## Features

- Medicine catalog with categories, brands and images.
- Public price quotes and customer inquiries.
- Endpoints for listing, creating, updating and deleting medicines.
- Serves the compiled React app from `api/templates` and `api/static`.

## API

| Method | Path | Description |
|---|---|---|
| `GET/POST` | `/api/medicinas` | List or create medicines |
| `GET/PUT/DELETE` | `/api/medicinas/<id>` | Read, update or delete one medicine |
| `GET/POST` | `/api/clases` | Medicine categories |
| `GET/POST` | `/api/marcas` | Medicine brands |
| `GET/POST` | `/api/cliente` | Customer quotes and requests |

## Project structure

```text
api/
  __init__.py     Application factory and blueprint registration
  db.py           MongoDB connection
  routes/         medicina, client and classes blueprints
  templates/      Compiled frontend entry point
  static/         Compiled frontend assets
wsgi.py           WSGI entry point
Procfile          Gunicorn process definition
```

## Run locally

Requirements: Python 3.9+ and a MongoDB database.

1. Create a virtual environment and install the dependencies:

   ```bash
   python -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   ```

2. Copy the environment template and fill in your own values:

   ```bash
   cp .env.example api/.env
   ```

   `MONGO_URI` is the MongoDB connection string. `CLOUD_NAME`, `API_KEY` and `API_SECRET` are the Cloudinary credentials used for uploads.

3. Start the API:

   ```bash
   FLASK_APP=wsgi.py flask run --port 8000
   ```

   Or with Gunicorn, as in production:

   ```bash
   gunicorn -b 0.0.0.0:8000 api:'create_app()'
   ```

The app is served at `http://localhost:8000`.
