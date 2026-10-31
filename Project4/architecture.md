# Project 4: Software Architecture
## CSCI 4221 - Final Grade Calculator
### Group 4

**Prepared By:** Jakedrian Wright

**Team Members:** Jakedrian Wright, Jalen Davis, and Malachi Johnson

**Instructor:** Dr. Wanjun Hu

---

# Section 1: Description of the Container

## 1.1 Introduction

Our Final Grade Calculator will be developed as cloud-based software. The application will allow students to enter their assignment, quiz, examination, and final examination grades. Students will be able to view their current course averages, estimated final grades, and the grades they need on upcoming examinations to achieve their desired course grades.

The application will use Docker containers to package and run the software in a consistent environment.

## 1.2 Docker Container Description

A Docker container is an isolated environment that contains the application and the resources needed to run it.

Our proposed application container will include:

- Application source code.
- Backend application files.
- Grade calculation logic.
- Required software dependencies.
- Application runtime environment.
- Configuration files.
- Frontend files served by the application.

The container will communicate with a shared cloud database to retrieve and store student grade information.

## 1.3 Cloud-Based Software

Cloud-based software allows users to access an application through the internet instead of relying entirely on software installed on their personal computers.

Students will access the Final Grade Calculator through a web browser. The application will process their information through the backend and communicate with the cloud database.

## 1.4 Database Location

Our application will use a shared cloud database rather than individual local databases.

The shared database will allow the application to store and retrieve course information, assignments, and student grades.

The database will be hosted separately from the Docker application container.

## 1.5 Docker Image and Daemon

A Docker image is a blueprint used to create a Docker container.

The Docker daemon is the background service responsible for managing Docker images, containers, and other Docker resources.

These technologies will help package, deploy, and manage our application.

---

# Section 2: Components and Necessary Files

## 2.1 Overall Architecture

Our Final Grade Calculator will use a combination of layered and client-server architecture.

The application will contain three major components:

1. User Interface Component.
2. Grade Calculation Component.
3. Course Management Component.

These components will communicate with each other and use a shared cloud database.

## 2.2 User Interface Component

**Assigned To:** Jalen Davis

**Purpose:**

The User Interface Component will allow students to interact with the Final Grade Calculator.

Students will be able to enter grades, select courses, and view their calculated results.

**Subcomponents:**

- Grade input form.
- Course selection.
- Grade results display.
- Navigation and application layout.

**Necessary Files:**

- index.html
- style.css
- script.js

## 2.3 Grade Calculation Component

**Assigned To:** Jakedrian Wright

**Purpose:**

The Grade Calculation Component will process student grades and calculate course averages and final letter grades.

It will also determine what score a student needs on an upcoming final examination to reach a desired course grade.

**Subcomponents:**

- Assignment grade calculations.
- Quiz grade calculations.
- Examination grade calculations.
- Weighted average calculations.
- Final letter grade determination.
- Desired final grade calculations.

**Necessary Files:**

- gradeCalculator.js
- gradeCalculator.css
- gradeCalculator.html

**Database Usage:**

This component will retrieve grade information from the shared database. It will use the assignment, quiz, and examination grades to calculate student averages.

## 2.4 Course Management Component

**Assigned To:** Malachi Johnson

**Purpose:**

The Course Management Component will organize and manage course information and grading categories.

It will help connect student grades to the appropriate course.

**Subcomponents:**

- Course information management.
- Assignment category management.
- Grading weight management.
- Course record retrieval.

**Necessary Files:**

- courseManagement.js
- courses.html
- courses.css

**Database Usage:**

This component will retrieve and manage course information and grading categories through the shared cloud database.

## 2.5 How the Components Work Together

The student will first interact with the User Interface Component to enter grades.

The Grade Calculation Component will process the grade information and calculate the student's course average.

The Course Management Component will provide the necessary course information and grading categories.

The application will communicate with the shared cloud database to store and retrieve information.

---

# Section 3: Structure of the Related Table in the Database

## 3.1 Database Description

Our Final Grade Calculator will use a shared relational database hosted in the cloud.

The database will store information about courses, assignments, quizzes, examinations, and student grades.

The database will allow the application components to access the information they need.

## 3.2 Grade_Items Table

**Assigned To:** Jakedrian Wright

**Purpose:**

The Grade_Items table will store individual assignments, quizzes, examinations, and other graded activities associated with a course and student.

### Table Structure

| Column Name | Data Type | Description |
|---|---|---|
| grade_item_id | INT | Unique grade item identifier |
| student_id | INT | Identifies the student |
| course_id | INT | Identifies the course |
| item_name | VARCHAR(100) | Name of assignment or examination |
| category | VARCHAR(50) | Assignment, Quiz, Exam, or Final |
| points_earned | DECIMAL(6,2) | Points earned by student |
| total_points | DECIMAL(6,2) | Total possible points |
| weight | DECIMAL(5,2) | Percentage weight of the item |
| due_date | DATE | Due date of the graded item |

### Primary Key

The primary key will be grade_item_id. It will uniquely identify each record in the Grade_Items table.

### Foreign Keys

- student_id will reference the student record in the Students table.
- course_id will reference the course record in the Courses table.

### Database Relationships

Each grade item will belong to a particular student and course.

A student may have multiple grade items within a course. A course may also contain multiple assignments, quizzes, and examinations.

## 3.3 How the Table Will Be Used

The Grade_Items table will provide the Grade Calculation Component with the information needed to calculate student grades.

For example, when a student enters assignment and examination grades, the application will use the stored points earned, total possible points, and grading weights to calculate the overall course average.

The table will help the application organize and retrieve student grade information accurately.

## 3.4 Conclusion

The proposed architecture will organize the Final Grade Calculator into separate components that work together.

Using cloud-based software, Docker containers, and a shared relational database will provide an organized structure for developing and managing the application.

Each team member will be responsible for an assigned component while working together to complete the Final Grade Calculator.