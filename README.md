# Jiana Academy — School System

A simple school website built to learn Django. A student registers, logs in,
and sees a member dashboard with a dropdown menu: **School Information** and
**My Profile**.

The project is split into a **backend** (a Django REST API that returns JSON)
and a **frontend** (plain HTML, CSS and JavaScript) that talk to each other
over JSON, using JWT for authentication.

## Tech stack

- **Backend:** Django, Django REST Framework, SimpleJWT
- **Database:** PostgreSQL
- **Frontend:** HTML, CSS, JavaScript (no framework)

## Project structure

- `backend/` — the Django API (apps: accounts, students, school)
- `frontend/` — the HTML/CSS/JS pages

## Setup

### Backend

    cd backend
    python -m venv venv
    venv\Scripts\activate
    pip install -r requirements.txt

Copy `.env.example` to `.env` and fill in your own values, then:

    python manage.py migrate
    python manage.py createsuperuser
    python manage.py runserver

### Frontend

Open the `frontend` folder and serve `index.html` with Live Server
(or any static file server).