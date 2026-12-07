# w4s.com (Work for Students)

Serwis internetowy łączący studentów poszukujących elastycznego zatrudnienia z pracodawcami.

## Stack technologiczny

- **Frontend:** React + TypeScript + Vite
- **Backend:** Python + Django + Django REST Framework
- **Baza danych:** PostgreSQL (Docker)

## Wymagania wstępne

- Docker Desktop (lub OrbStack / Colima)
- Python 3.10+
- Node.js 18+

## Uruchomienie projektu lokalnie

### 1. Baza danych (PostgreSQL)

W głównym katalogu projektu uruchom kontener z bazą danych:

```bash
docker compose up -d
```

### 2. Backend (Django)

Otwórz terminal w katalogu `backend`:

```bash
cd backend
python3 -m venv venv
```

Aktywuj środowisko wirtualne:

- **macOS / Linux:** `source venv/bin/activate`
- **Windows:** `venv\Scripts\activate`

Zainstaluj zależności, wykonaj migracje i uruchom serwer:

```bash
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Backend będzie dostępny pod adresem: `http://localhost:8000`

### 3. Frontend (React + Vite)

Otwórz drugi terminal w katalogu `frontend`:

```bash
cd frontend
npm install
npm run dev
```

Frontend będzie dostępny pod adresem: `http://localhost:5173`

## Weryfikacja środowiska

- **Aplikacja webowa:** `http://localhost:5173` (wyświetla status połączenia z backendem i wersję PostgreSQL)
- **Endpoint testowy API:** `http://localhost:8000/api/health/`
- **Panel administratora:** `http://localhost:8000/admin/`
