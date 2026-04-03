from flask import Flask, render_template, request, redirect, url_for, flash
import uuid
from datetime import datetime
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = Flask(__name__)
app.secret_key = 'your_secret_key_here'  # Change this in production

# In-memory database (for testing without MongoDB)
students_db = [
    {
        '_id': '1',
        'name': 'John Doe',
        'email': 'john.doe@example.com',
        'course': 'Computer Science',
        'phone': '+1234567890',
        'age': 20
    },
    {
        '_id': '2',
        'name': 'Jane Smith',
        'email': 'jane.smith@example.com',
        'course': 'Engineering',
        'phone': '+0987654321',
        'age': 21
    },
    {
        '_id': '3',
        'name': 'Bob Johnson',
        'email': 'bob.johnson@example.com',
        'course': 'Business',
        'phone': '+1122334455',
        'age': 22
    }
]

# Routes
@app.route('/')
def index():
    """Display all students"""
    students = sorted(students_db, key=lambda x: x['name'])
    return render_template('index.html', students=students)

@app.route('/add', methods=['GET', 'POST'])
def add_student():
    """Add a new student"""
    if request.method == 'POST':
        try:
            student_data = {
                '_id': str(uuid.uuid4()),
                'name': request.form['name'],
                'email': request.form['email'],
                'course': request.form['course'],
                'phone': request.form['phone'],
                'age': int(request.form['age'])
            }
            
            # Validate required fields
            if not all([student_data['name'], student_data['email'], student_data['course']]):
                flash('Name, Email, and Course are required fields!', 'error')
                return render_template('add.html')
            
            # Check if email already exists
            existing_student = next((s for s in students_db if s['email'] == student_data['email']), None)
            if existing_student:
                flash('A student with this email already exists!', 'error')
                return render_template('add.html')
            
            # Add student to in-memory database
            students_db.append(student_data)
            flash('Student added successfully!', 'success')
            return redirect(url_for('index'))
            
        except ValueError:
            flash('Please enter a valid age!', 'error')
            return render_template('add.html')
        except Exception as e:
            flash(f'An error occurred: {str(e)}', 'error')
            return render_template('add.html')
    
    return render_template('add.html')

@app.route('/edit/<student_id>', methods=['GET', 'POST'])
def edit_student(student_id):
    """Edit student details"""
    try:
        student = next((s for s in students_db if s['_id'] == student_id), None)
        if not student:
            flash('Student not found!', 'error')
            return redirect(url_for('index'))
        
        if request.method == 'POST':
            try:
                updated_data = {
                    'name': request.form['name'],
                    'email': request.form['email'],
                    'course': request.form['course'],
                    'phone': request.form['phone'],
                    'age': int(request.form['age'])
                }
                
                # Validate required fields
                if not all([updated_data['name'], updated_data['email'], updated_data['course']]):
                    flash('Name, Email, and Course are required fields!', 'error')
                    return render_template('edit.html', student=student)
                
                # Check if email already exists (excluding current student)
                existing_student = next((s for s in students_db if s['email'] == updated_data['email'] and s['_id'] != student_id), None)
                if existing_student:
                    flash('A student with this email already exists!', 'error')
                    return render_template('edit.html', student=student)
                
                # Update student in in-memory database
                student_index = next((i for i, s in enumerate(students_db) if s['_id'] == student_id), None)
                if student_index is not None:
                    students_db[student_index].update(updated_data)
                
                flash('Student updated successfully!', 'success')
                return redirect(url_for('index'))
                
            except ValueError:
                flash('Please enter a valid age!', 'error')
                return render_template('edit.html', student=student)
            except Exception as e:
                flash(f'An error occurred: {str(e)}', 'error')
                return render_template('edit.html', student=student)
        
        return render_template('edit.html', student=student)
        
    except Exception as e:
        flash(f'Invalid student ID: {str(e)}', 'error')
        return redirect(url_for('index'))

@app.route('/delete/<student_id>', methods=['POST'])
def delete_student(student_id):
    """Delete a student"""
    try:
        global students_db
        students_db = [s for s in students_db if s['_id'] != student_id]
        flash('Student deleted successfully!', 'success')
    except Exception as e:
        flash(f'An error occurred: {str(e)}', 'error')
    
    return redirect(url_for('index'))

@app.route('/view/<student_id>')
def view_student(student_id):
    """View student details"""
    try:
        student = next((s for s in students_db if s['_id'] == student_id), None)
        if not student:
            flash('Student not found!', 'error')
            return redirect(url_for('index'))
        return render_template('view.html', student=student)
    except Exception as e:
        flash(f'Invalid student ID: {str(e)}', 'error')
        return redirect(url_for('index'))

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
