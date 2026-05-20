# Flask Todo API Setup Guide

This project is a small Flask API connected to MySQL. It exposes endpoints to create and fetch todo tasks.

## 1. Prerequisites

Make sure these are installed on your machine:

- Python 3.10+
- MySQL Server
- `pip`

## 2. Open the project folder

From PowerShell:

```powershell
cd E:\VS_Projects\server_test
```

## 3. Create and activate a virtual environment

If you do not already have one, create it:

```powershell
python -m venv .venv
```

Activate it:

```powershell
.\.venv\Scripts\activate
```

If your environment folder has a different name, activate that one instead.

## 4. Install dependencies

Install the packages used by `app.py`:

```powershell
pip install flask flask-sqlalchemy flask-cors mysql-connector-python
```

## 5. Create the MySQL database

Open MySQL and create the database used by the app:

```sql
CREATE DATABASE todo_db;
```

The current connection string in `app.py` is:

```python
mysql+mysqlconnector://root:@localhost/todo_db
```

That means:

- MySQL user: `root`
- Password: empty
- Host: `localhost`
- Database: `todo_db`

If your MySQL setup is different, update the connection string in `app.py` before running the server.

## 6. Start the Flask server

Run:

```powershell
python app.py
```

What happens on startup:

- Flask starts on port `5000`
- `db.create_all()` creates the `tasks` table if it does not already exist

Expected local API base URL:

```text
http://127.0.0.1:5000
```

## 7. Available API endpoints

### Get all tasks

Request:

```http
GET /tasks
```

Example:

```powershell
Invoke-RestMethod -Method Get -Uri http://127.0.0.1:5000/tasks
```

### Add a new task

Request:

```http
POST /tasks
Content-Type: application/json
```

Body example:

```json
{
  "title": "Finish the Flask API"
}
```

PowerShell example:

```powershell
$body = @{ title = 'Finish the Flask API' } | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri http://127.0.0.1:5000/tasks -ContentType 'application/json' -Body $body
```

## 8. Expected table structure

The app creates a table named `tasks` with these columns:

- `id` - integer primary key
- `title` - string, required
- `completed` - boolean, default `False`

## 9. Common issues

### MySQL connection fails

Check:

- MySQL service is running
- The `todo_db` database exists
- Your username and password in `app.py` are correct

### Module not found errors

Your virtual environment may not be active, or dependencies are not installed. Activate the venv and run the install command again.

### Port 5000 already in use

Stop the other process using port `5000`, or change the port in `app.py`.

## 10. Project file

Main application file:

- `app.py`