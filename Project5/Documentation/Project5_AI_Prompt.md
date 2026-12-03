# Project 5: Create Your Apps Using AI
**Course:** CSCI 4221  
**Group:** 4  
**Project:** Final Grade Calculator  
**Prepared by:** Jakedrian Wright  
**Team Members:** Jakedrian Wright, Jalen Davis, and Malachi Johnson

## Section 1: Brief Application Statement

The CSCI 4221 Final Grade Calculator is a mobile application developed using React Native and Expo. It helps college students calculate their estimated course grades and determine what score they need on their final examination to reach a desired course grade.

Students can enter their assignment average, quiz average, exam average, final exam weight, and final exam grade. The application calculates the estimated course grade and displays a numerical and letter grade. It also includes a final exam score predictor and a reset function.

## Section 2: Product Vision Statement — Project 1

Our vision is to create a simple, user-friendly Final Grade Calculator that helps students determine their current or expected course grade and understand what grade they may need on their final examination to achieve their desired overall course grade.

The application is designed to make grade calculations easier, reduce calculation errors, and help students make informed academic decisions.

## Section 3: Project 2 — Prototypes

The original Project 2 prototype was designed as a simple grade calculator with a main screen and results screen.
**Project 2 Prototype Screenshot**

The original Project 2 prototype was created using HTML and demonstrates the Final Grade Calculator interface. A screenshot of the working prototype is included in the Project 5 Documentation folder.

**Screenshot file:** `Project/Project2_Prototype.png`

The screenshot shows the grade-entry fields, Calculate Grade button, and calculated course grade.

### Main Screen
- Application title: Final Grade Calculator
- Course name input
- Assignment average input
- Quiz average input
- Exam average input
- Final exam weight input
- Final exam grade input
- Calculate Grade button
- Reset functionality in the design description

### Results Screen
- Estimated numerical course grade
- Desired final course grade input
- Required final exam score calculation
- Calculate Required Score button
- Back to Main Screen navigation

### Original Prototype Calculation

The prototype calculates the average of assignment, quiz, and exam grades, then combines that average with the final exam grade using the final exam weight.

### Prototype Attachments
Insert the original Project 2 prototype screenshots in this section before submitting the document. The original HTML prototype and prototype design description should also be included as supporting materials.

## Section 4: Project 3 — Features, Personas, Scenarios, and User Stories

### Application Features

1. **Current Grade Calculator — Jakedrian Wright:** Allows students to enter grades and calculate their current course grade.
2. **Weighted Grade Calculation — Jalen Davis:** Uses category grades and weights to calculate how each category contributes to the overall grade.
3. **Final Exam Score Predictor — Malachi Johnson:** Calculates the final exam score needed to reach a desired course grade.

### Personas

- **Alex Johnson:** A student who wants to track grades, identify areas for improvement, and determine the score needed on the final exam.
- **Taylor Smith:** A student taking multiple courses who wants to save time, reduce calculation errors, and understand academic performance.
- **Jordan Williams:** A student preparing for final exams who wants to set a realistic grade target and understand the score needed to achieve it.

### Scenarios

- Alex enters assignment, quiz, and exam grades to view a current course grade.
- Taylor enters grades and category weights to understand the weighted course average.
- Jordan enters a current grade, final exam weight, and desired grade to calculate the required final exam score.

### User Stories

1. As a college student, I want to enter my grades so I can see my current course grade and academic progress.
2. As a college student taking multiple courses, I want to enter grades and category weights so I can understand how each category affects my overall grade.
3. As a student preparing for a final exam, I want to enter my desired course grade so I can see what score I need on the final exam.

## Section 5: Project 4 — Software Architecture

The original Project 4 architecture design combined layered and client-server architecture.

### Main Components

1. **User Interface — Jalen Davis:** Handles grade entry, course selection, results display, and navigation.
2. **Grade Calculation — Jakedrian Wright:** Processes assignment, quiz, and exam grades; calculates weighted averages, letter grades, and required final exam scores.
3. **Course Management — Malachi Johnson:** Manages course information, grade categories, weights, and related records.

### Database Design

The proposed shared cloud relational database stores course information, assignments, quizzes, examinations, and student grades.

The Grade_Items table includes:
- grade_item_id
- student_id
- course_id
- item_name
- category
- points_earned
- total_points
- weight
- due_date

### Container Architecture

Project 4 proposed using Docker to package application source code, dependencies, runtime components, and configuration files. The shared cloud database would remain separate from the application container.

### Project 5 Mobile Adaptation

For Project 5, the application is being implemented as a React Native Expo mobile application. The original architecture and features guide the mobile implementation, while the Expo project uses its own React Native files and Node.js-based development environment.

## AI Development Instructions

Use the information in Sections 1–5 to develop and improve the CSCI 4221 Final Grade Calculator.

The application must:
- Use React Native and Expo.
- Have a clean and easy-to-use home screen.
- Allow students to enter course information and grades.
- Calculate estimated course grades.
- Display numerical and letter grades.
- Calculate the required final exam score for a desired course grade.
- Validate inputs between 0 and 100.
- Explain invalid entries and impossible grade targets.
- Include working Calculate Grade and Reset buttons.
- Include a working Calculate Required Score button.
- Preserve the original Project 2 calculation behavior.
- Be runnable locally using Expo.

The application should be tested to confirm that all buttons and calculations work correctly.