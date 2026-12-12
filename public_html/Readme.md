# Student Enrollment System using JsonPowerDB

## Description

The **Student Enrollment System** is a web-based application developed using HTML, CSS, Bootstrap, JavaScript, jQuery, and JsonPowerDB (JPDB).

The application allows users to manage student enrollment records efficiently through a simple and user-friendly interface. It uses JsonPowerDB as its backend database to perform CRUD (Create, Read, Update, Delete) operations.

Users can enter a student's Roll Number to check whether the student record already exists. Based on the availability of the record, the application enables the appropriate operations.

### Key Features

- Add new student enrollment records.
- Retrieve existing student details using Roll Number.
- Update student information.
- Reset the enrollment form.
- Validate student input fields.
- Store and manage student data using JsonPowerDB.
- Responsive user interface using Bootstrap.

## Technologies Used

- HTML5
- CSS3
- Bootstrap 5
- JavaScript
- jQuery
- JsonPowerDB

## Benefits of Using JsonPowerDB

JsonPowerDB is a high-performance, lightweight, and easy-to-use database that provides several advantages:

1. **Simple and Easy to Use:** Provides a straightforward API for database operations.
2. **Serverless Database:** Reduces the need for complex backend infrastructure.
3. **Fast Development:** Allows developers to perform database operations with minimal coding.
4. **Schema-Free:** Provides flexibility when working with JSON-based data.
5. **REST API Support:** Makes database integration easier with web applications.
6. **Lightweight:** Suitable for small and medium-sized application development.
7. **Efficient Data Management:** Supports operations such as inserting, retrieving, and updating records.

## Scope of Functionalities

The application provides the following functionalities:

| Functionality | Description |
|---|---|
| Add Student | Saves a new student record in the database. |
| Retrieve Student | Fetches student information using Roll Number. |
| Update Student | Modifies an existing student's information. |
| Reset Form | Clears all input fields. |
| Input Validation | Ensures required information is entered before submission. |

## How to Use

1. Clone or download this repository.
2. Open the project folder.
3. Launch `index.html` in a web browser.
4. Enter a student's Roll Number.
5. If the Roll Number already exists, the application retrieves the student's information and enables the Update option.
6. If the Roll Number does not exist, enter the student's details and save the record.
7. Use the Reset button to clear the form.

## Project Structure

```text
Assessment_Project/
├── public_html/
     ├── index.html
     ├── js/
     │   └── index.js
     └── README.md
```

*Note: The folder structure above is illustrative; adjust it if your actual project structure differs.*

## Project Status

**Status: Completed**

The basic student enrollment functionalities have been implemented using JsonPowerDB. The project demonstrates database connectivity and CRUD operations through a frontend web application.

## Release History

### Version 1.0.0 – Initial Release

- Created the Student Enrollment System interface.
- Integrated JsonPowerDB with the application.
- Implemented student record retrieval using Roll Number.
- Implemented saving new student records.
- Implemented updating existing student records.
- Added form reset functionality.
- Designed a responsive interface using Bootstrap.

## Security Note

The JsonPowerDB connection token is sensitive. Never publish an active connection token in frontend JavaScript or commit it to a public GitHub repository. Use a secure backend to handle database requests and protect credentials.

## Sources

- [JsonPowerDB Official Website](https://login2explore.com/)
- [JsonPowerDB Documentation](https://login2explore.com/jpdb/docs.html)
- [Bootstrap Documentation](https://getbootstrap.com/docs/5.3/)
- [jQuery Documentation](https://api.jquery.com/)

## Author

**Vipul Yadav**

Student | Computer Science and Engineering

GitHub: [vipulyadav-2004](https://github.com/vipulyadav-2004)
