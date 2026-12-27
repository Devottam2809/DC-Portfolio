# Portfolio — Python (Flask) + Tailwind CSS

A minimal responsive portfolio with a dark/light theme toggle that persists in `localStorage`.

## Run locally

```bash
python -m venv .venv
# Windows
.venv\Scripts\activate
# macOS/Linux
source .venv/bin/activate

pip install -r requirements.txt
python app.py
```

Open http://127.0.0.1:5000

## Deploy (free tier)

- **Render**: connect repo, build command `pip install -r requirements.txt`, start command `gunicorn app:app`.
- **PythonAnywhere**: upload files, set WSGI to import `app` from `app.py`.
- **Heroku**: `Procfile` already included.