# Student Feedback Automation System

## Project Overview

The Student Feedback Automation System is a full-stack application designed to streamline the collection, processing and management of student feedback.

The application provides a React-based student feedback interface and an automated n8n backend that validates submissions, classifies feedback according to rating, stores records in Google Sheets and sends email alerts for low ratings.

## Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3

### Backend and Automation
- n8n
- REST API
- Webhooks
- JavaScript
- JSON

### Integrations
- Google Sheets
- Gmail
- Google OAuth2

### Development and Testing
- Visual Studio Code
- cURL
- Git and GitHub

## Key Features

- Student feedback submission form.
- Interactive five-star rating system.
- Automated input validation.
- Conditional workflow routing.
- Automatic feedback prioritisation.
- Google Sheets data storage.
- Automated email notifications for low ratings.
- Structured JSON responses.
- Submission timestamps.
- Published production webhook.

## System Architecture

The system consists of three main components:

1. Frontend – React-based student feedback interface.
2. Backend – n8n workflow responsible for processing and validating feedback.
3. Integrations – Google Sheets for data storage and Gmail for automated notifications.

## Workflow Logic

### Low Rating (1–2 Stars)

- Priority: High
- Status: Requires Attention
- Feedback is stored in Google Sheets.
- An automated email alert is sent to the administrator.
- A successful JSON response is returned.

### Normal Rating (3–5 Stars)

- Priority: Normal
- Status: Received
- Feedback is stored in Google Sheets.
- No email alert is triggered.
- A successful JSON response is returned.

### Invalid Feedback

- Submitted information is validated.
- Invalid submissions are rejected.
- An error response is returned.

## Database Structure

The Google Sheets database stores the following information:

- Student name
- Email address
- Course name
- Rating
- Feedback message
- Priority
- Status
- Submission timestamp

## Installation and Setup

### Frontend

Install the required dependencies:

`npm install`

Start the development server:

`npm run dev`

Create a production build:

`npm run build`

### Backend

1. Import the exported workflow JSON file into n8n.
2. Configure Google Sheets credentials.
3. Configure Gmail credentials.
4. Configure the feedback spreadsheet and column mappings.
5. Configure the email notification recipient.
6. Publish the workflow.
7. Configure the frontend to use the production webhook URL.

## Testing and Quality Assurance

The backend workflow was tested using cURL requests through the terminal.

Successfully verified:

- Low-rating feedback processing.
- Normal-rating feedback processing.
- Google Sheets data storage.
- Automated email alert delivery.
- Successful HTTP 200 responses.
- Correct priority and status classification.
- Production webhook execution.
- Normal-rating submissions without email alerts.

## Future Improvements

- AI-powered sentiment analysis.
- Automated feedback summaries.
- Administrative analytics dashboard.
- Student authentication.
- Enhanced security and access control.
- Automated reporting.

## Project Version

v1.1 – Final Workflow Fix

## Author

Sipho Gift Topisi

Full Stack AI Engineering – Zaio

December 2026

## Conclusion

This project demonstrates the practical application of frontend development, workflow automation, API integration, conditional logic, data management and automated notifications to solve a real-world educational problem.