from flask import Flask, jsonify, request
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Prevents browser security errors when React talks to Python

# Connect Python to MySQL (Format: mysql+mysqlconnector://username:password@host/database_name)
app.config['SQLALCHEMY_DATABASE_URI'] = 'mysql+mysqlconnector://root:@localhost/todo_db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

# ORM Model: This defines the structure of your MySQL table automatically
class Task(db.Model):
    __tablename__ = 'tasks'
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    completed = db.Column(db.Boolean, default=False)

    def to_dict(self):
        return {"id": self.id, "title": self.title, "completed": self.completed}

# Endpoint 1: Fetch all tasks from MySQL
@app.route('/tasks', methods=['GET'])
def get_tasks():
    all_tasks = Task.query.all()  # ORM handles the "SELECT * FROM tasks" query
    return jsonify([task.to_dict() for task in all_tasks])

# Endpoint 2: Add a new task to MySQL
@app.route('/tasks', methods=['POST'])
def add_task():
    data = request.json
    new_task = Task(title=data['title']) # Creates a new object
    db.session.add(new_task)             # Stages the object for saving
    db.session.commit()                  # ORM handles the "INSERT INTO" query
    return jsonify(new_task.to_dict()), 201

if __name__ == '__main__':
    with app.app_context():
        db.create_all()  # Instructs Python to build the MySQL table if it doesn't exist
    app.run(port=5000, debug=True)
