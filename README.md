Screen recording video link- https://drive.google.com/file/d/1ldA2RPSQL1LRgnv2KpB4UhqrGnMMXaI5/view?usp=sharing
Interview Preparation Intelligence

Interview Preparation Intelligence is an AI-powered interview readiness platform designed to simulate recruiter-style evaluation for company-specific hiring preparation.

The platform analyzes multiple candidate inputs including resume, GitHub profile, portfolio links, communication videos, technical explanation videos, and aptitude performance to generate detailed recruiter-grade insights.

Built as a hackathon MVP, the goal of the project is to move beyond generic resume screening and create a more holistic candidate evaluation experience.

FEATURES

AI Recruiter Analysis
Resume parsing and evaluation
Company-specific recruiter insights
Technical readiness scoring
Communication analysis
GitHub project evaluation
Recruiter-style verdict generation
Resume Intelligence
Extracts text from uploaded PDF resume
Evaluates technical stack relevance
Detects skill-project mismatch
Generates strengths and red flags
Suggests recruiter-focused improvements
GitHub & Portfolio Analysis
Cross-checks projects against resume claims
Identifies missing production-level projects
Evaluates technical depth
Detects lack of domain-specific work
Suggests impactful portfolio improvements
Communication Video Analysis
Two separate video uploads are used:
Intro Video:
Evaluates communication clarity, confidence, articulation, and professional presence
Technical Explanation Video:
Evaluates technical depth, explanation ability, implementation understanding, and engineering maturity
Aptitude Challenge
Interactive 40-second quiz
Analytical MCQ-based assessment
Fast decision-making evaluation
Pressure handling simulation
Logic and reasoning-focused questions
Quiz Intelligence Engine
Generates:
Quiz performance analysis
Pressure handling evaluation
Analytical reasoning insights
Recruiter-style aptitude feedback
Benchmark comparison
Detailed Recruiter Feedback
The platform generates:
Overall score
Resume score
Communication score
Technical score
Company fit score
Unique strengths
Red flags
Improvement points
Final recruiter verdict
WOW factor suggestions

TECH STACK

Frontend

React.js
Axios
Modern responsive UI
Interactive quiz interface

Backend

FastAPI
Python
REST APIs

AI & Processing

Groq API
LLaMA 3.3 70B
pdfplumber

Storage

In-memory assessment storage
Local upload handling

PROJECT FLOW

User uploads:
Resume PDF
Intro video
Technical explanation video
GitHub URL
Portfolio URL
Target company name
Backend processes:
Resume extraction
Recruiter intelligence generation
GitHub analysis
Company-specific evaluation
Quiz generation
Frontend displays:
Detailed scores
AI-generated insights
Recruiter analysis
Interactive aptitude challenge
Quiz analysis

HOW TO RUN

Backend

Open terminal
Navigate to backend folder

cd hackathon-mvp

Run backend

uvicorn app.main:app --reload

Backend runs on:
http://127.0.0.1:8000

Frontend

Open second terminal
Navigate to frontend

cd hackathon-mvp/frontend

Install dependencies

npm install

Start frontend

npm run dev

Frontend runs on:
http://localhost:5173

FUTURE IMPROVEMENTS

Real video transcription
Live speech analysis
Emotion detection
Real GitHub repository scraping
Dynamic company-specific quiz generation
Vector database memory
Interview chatbot simulation
ATS compatibility analysis
Real-time recruiter benchmarking

VISION

The goal is to transform interview preparation from passive resume review into an active recruiter-simulation experience that evaluates:

technical ability
communication
analytical reasoning
pressure handling
company alignment
engineering maturity

Instead of generic feedback, the platform attempts to provide insights similar to how elite recruiters and hiring panels assess candidates in real interviews.
