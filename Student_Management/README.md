# Student Management System

A complete Full Stack Student Management System built with Flask, MongoDB, and Bootstrap.

## Features

- **Full CRUD Operations**: Add, View, Edit, and Delete student records
- **Responsive Design**: Modern UI with Bootstrap 5
- **Search & Filter**: Real-time search and course filtering
- **Data Validation**: Client-side and server-side validation
- **Statistics Dashboard**: Overview cards showing student statistics
- **User-Friendly Interface**: Clean and intuitive design
- **MongoDB Integration**: Scalable database solution

## Tech Stack

- **Backend**: Python Flask
- **Frontend**: HTML5, CSS3, Bootstrap 5, JavaScript
- **Database**: MongoDB
- **Template Engine**: Jinja2

## Project Structure

```
Student_Management/
├── app.py                 # Main Flask application
├── requirements.txt       # Python dependencies
├── .env.example          # Environment variables example
├── README.md              # Project documentation
├── templates/             # HTML templates
│   ├── base.html         # Base template
│   ├── index.html        # Dashboard page
│   ├── add.html          # Add student form
│   ├── edit.html         # Edit student form
│   └── view.html         # View student details
└── static/               # Static files
    ├── css/
    │   └── style.css     # Custom CSS styles
    └── js/
        └── script.js      # Custom JavaScript
```

## Installation & Setup

### Prerequisites

1. **Python 3.8+** installed
2. **MongoDB** installed and running
3. **Git** (optional, for cloning)

### Step 1: Clone or Download the Project

```bash
# If using Git
git clone <repository-url>
cd Student_Management

# Or download and extract the ZIP file
```

### Step 2: Set Up Virtual Environment

```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate
```

### Step 3: Install Dependencies

```bash
pip install -r requirements.txt
```

### Step 4: Configure Environment Variables

```bash
# Copy the example environment file
copy .env.example .env

# Edit .env file with your MongoDB connection string
# Default: MONGO_URI=mongodb://localhost:27017/
```

### Step 5: Start MongoDB

Make sure MongoDB is running on your system:

```bash
# On Windows (if installed as service)
net start MongoDB

# On macOS (using Homebrew)
brew services start mongodb-community

# On Linux
sudo systemctl start mongod
```

### Step 6: Run the Application

```bash
python app.py
```

The application will start on:
- **Local URL**: http://localhost:5000
- **Network URL**: http://0.0.0.0:5000

## Usage

### 1. Dashboard
- View all students in a responsive table
- Search students by name, email, or course
- Filter by course
- Sort by different fields
- View statistics

### 2. Add Student
- Click "Add New Student" button
- Fill in the required fields (marked with *)
- Phone number is optional
- Click "Add Student" to save

### 3. Edit Student
- Click the edit icon (pencil) in the actions column
- Modify the student information
- Click "Update Student" to save changes

### 4. View Student
- Click the view icon (eye) in the actions column
- See detailed student profile
- Access quick actions

### 5. Delete Student
- Click the delete icon (trash) in the actions column
- Confirm the deletion in the popup
- Student will be permanently removed

## Student Data Fields

Each student record contains:
- **Name** (Required): Full name of the student
- **Email** (Required): Unique email address
- **Course** (Required): Course of study
- **Phone** (Optional): Contact number
- **Age** (Required): Student age (16-100)

## API Endpoints

- `GET /` - Dashboard with all students
- `GET /add` - Add student form
- `POST /add` - Process new student
- `GET /edit/<id>` - Edit student form
- `POST /edit/<id>` - Update student
- `POST /delete/<id>` - Delete student
- `GET /view/<id>` - View student details

## Database Schema

Students are stored in MongoDB with the following structure:

```json
{
  "_id": "ObjectId",
  "name": "Student Name",
  "email": "student@example.com",
  "course": "Computer Science",
  "phone": "+1234567890",
  "age": 20
}
```

## Features in Detail

### Search Functionality
- Real-time search as you type
- Searches across name, email, and course fields
- Shows "no results" message when applicable

### Filtering
- Filter students by course
- Instant filtering without page reload

### Sorting
- Sort by name, email, course, or age
- Maintains search and filter state

### Validation
- **Client-side**: HTML5 validation + JavaScript
- **Server-side**: Flask validation with error messages
- **Email uniqueness**: Prevents duplicate emails
- **Age validation**: Must be between 16-100

### Responsive Design
- Mobile-friendly layout
- Touch-friendly buttons
- Adaptive table display

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string in .env file
   - Verify MongoDB is accessible on localhost:27017

2. **Module Import Error**
   - Activate virtual environment
   - Install all requirements: `pip install -r requirements.txt`

3. **Port Already in Use**
   - Change port in app.py (line 119)
   - Or stop other applications using port 5000

4. **Permission Errors**
   - Run command prompt as administrator
   - Check folder permissions

### Debug Mode

The application runs in debug mode by default. For production:
- Set `FLASK_ENV=production`
- Set `FLASK_DEBUG=False`
- Use a proper WSGI server like Gunicorn

## Development

### Adding New Features

1. **New Routes**: Add to app.py
2. **New Pages**: Create templates in templates/
3. **New Styles**: Add to static/css/style.css
4. **New Scripts**: Add to static/js/script.js

### Customization

- **Colors**: Modify CSS variables in style.css
- **Layout**: Edit base.html template
- **Database**: Update MongoDB connection in app.py

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

For issues and questions:
- Check the troubleshooting section
- Review the code comments
- Test with sample data

---

**Happy Coding! 🚀**
