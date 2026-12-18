# AirMend
Overview
AirMend is an innovative Progressive Web Application (PWA) designed for wrist injury rehabilitation, utilizing cutting-edge technologies for hand gesture games. This README provides an in-depth look into the technical aspects of the AirMend project.

Table of Contents
Technologies Used
Project Structure
Key Features
Installation

Frontend:

React JS - JavaScript library for building user interfaces.
Hand Gesture Games (Backend):

Python - Core programming language.
Pygame - Library for creating 2D games.
MediaPipe - Cross-platform, customizable ML solutions for live and streaming media.
OpenCV - Open-source computer vision and machine learning software library.
Flask - Micro web framework for backend integration.
Database:

MongoDB - NoSQL database for storing user and exercise data.
Project Structure
The project is organized into the following directories:

frontend: Contains the React JS application for the PWA website.
handgesture_games: Implements hand gesture games using Python, Pygame, MediaPipe, and OpenCV.
backend: Integrates Flask to manage backend logic and communication.
database: Manages the MongoDB database and data models.
Key Features
PWA Website:

Developed using React JS, ensuring a responsive and engaging user interface.
Hand Gesture Games:

Utilizes Python, Pygame, MediaPipe, and OpenCV to create interactive and immersive hand gesture games.
Flask Integration:

Integrates Flask for seamless communication between the frontend and backend.
MongoDB Database:

Stores user profiles, exercise data, and progress using MongoDB as a NoSQL database.
Installation
To install the project locally, follow these steps:

Clone the repository: git clone https://github.com/your-username/AirMend.git
Navigate to the project directory: cd AirMend
Install dependencies:
# Install frontend dependencies
cd frontend && npm install

# Install backend dependencies
cd backend && pip install -r requirements.txt
