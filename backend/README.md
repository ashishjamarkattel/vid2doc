# DocGenie Backend (FastAPI)

Python FastAPI service that backs the DocGenie frontend. It provides:

- Supabase-backed authentication (signup/login/me)
- Document CRUD placeholders
- File upload endpoint with local storage and mock AI step generation

## Requirements

- Python 3.11+
- Supabase project (URL + service key)

## Setup

1. Create a virtual environment and install dependencies:
   ```bash
   cd backend
   python -m venv .venv
   source .venv/bin/activate
   pip install -r requirements.txt
   ```

2. Create `.env` based on `.env.example` and set:
   ```
   SUPABASE_URL=https://<your-project>.supabase.co
   SUPABASE_SERVICE_KEY=<service-role-key>
   ```

3. Run the API:
   ```bash
   uvicorn app.main:app --reload
   ```

   API will be available at `http://127.0.0.1:8000`.

## Key Endpoints

| Method | Path               | Description                      |
|--------|--------------------|----------------------------------|
| POST   | `/auth/signup`     | Create a new user in Supabase    |
| POST   | `/auth/login`      | Authenticate and get tokens      |
| GET    | `/auth/me`         | Get current authenticated user   |
| GET    | `/documents`       | List documents for the user      |
| GET    | `/documents/{id}`  | Get a specific document          |
| POST   | `/documents/upload`| Upload a recording/screenshot    |

All document routes require `Authorization: Bearer <token>` header using the Supabase access token returned from login/signup.

Uploads are stored locally under `backend/storage/uploads`. Document metadata is kept in `backend/app/data/documents.json` for demo purposes.

