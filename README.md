Nineleaps Campus Hiring Analytics & Automation System

A full-stack Talent Acquisition Analytics platform designed to track, analyze, and optimize the end-to-end campus recruitment lifecycle.

This project simulates a real-world recruitment intelligence system used by Talent Acquisition teams to monitor hiring pipelines, analyze campus performance, forecast hiring outcomes, and understand external job market demand.

The platform integrates data pipelines, automation workflows, and analytics dashboards to transform traditional recruitment spreadsheets into a data-driven hiring decision system.
Tech Stack
Frontend

HTML5

CSS3

JavaScript

Chart.js (Data Visualization)

Backend

Node.js

Express.js

REST APIs

Data Storage

Google Sheets (Cloud-based operational data store)

ETL & Data Engineering

Python (Pandas) – Data cleaning & transformation

Selenium – Job market scraping

Google Apps Script – Workflow automation

Analytics & Visualization

Looker Studio (Business Intelligence dashboards)

Version Control

Git

GitHub

Key Features
1️.Candidate Pipeline Tracking

Auto-generated candidate IDs

Recruitment stage tracking:

Online Test → R1 Interview → R2 Interview → Offer

Manual recruiter updates for candidate progress

Automated delay detection for candidates stuck in pipeline (>7 days)

Centralized candidate lifecycle monitoring

2️.Campus Performance Analytics

Analyze hiring performance across different colleges:

Total candidates per campus

Offer conversion rate by college

Tier-based college segmentation

Target vs achieved hiring analysis

This helps recruiters identify high-performing campuses.

3️.Hiring Funnel Analytics Dashboard

Provides real-time visibility into the recruitment pipeline.

Metrics included:

Total candidates in pipeline

Test pass rate

R1 interview conversion rate

R2 interview conversion rate

Offer release rate

Funnel visualization

The system also identifies pipeline bottlenecks, helping recruiters optimize hiring stages.

4️.External Job Market Demand Analysis

The platform integrates external job market insights by scraping job listings.

Insights generated:

Most demanded technical roles

Top hiring locations

Total market job openings

Role demand distribution

This allows companies to align campus hiring strategy with industry demand.

5️.Hiring Forecasting Engine

Predicts hiring outcomes based on current pipeline metrics.

Capabilities include:

Offer volume projection

Required pipeline size to achieve hiring targets

Stage drop-off analysis

Recruitment performance insights

This enables data-driven workforce planning.

System Architecture

The system follows a data pipeline architecture combining automation, ETL, and analytics.

Candidate Data Pipeline
Google Form (Candidate Registration)
            ↓
raw_registration (Google Sheets)
            ↓
Google Apps Script Automation
            ↓
stage_tracking Sheet
            ↓
Python ETL Cleaning Pipeline
            ↓
cleaned_stage (Analytics Ready Data)
            ↓
Node.js API Server
            ↓
Web Dashboard + Looker Studio Analytics
Job Market Data Pipeline
Job Portals (Simulated Scraping)
            ↓
Selenium Web Scraper
            ↓
CSV Dataset
            ↓
Python ETL Processing
            ↓
job_demand Sheet
            ↓
Market Demand Analytics Dashboard
Automation Workflows

The system includes automated recruitment operations:

Automatic candidate ID generation

Stage tracking updates

Automated email notifications for offer releases

ETL pipeline execution when server starts

Real-time dashboard refresh through API endpoints

Web Dashboard Modules

The platform includes multiple analytics modules:

Dashboard Overview

Key hiring KPIs:

Total candidates

Offers released

Offer conversion rate

R1 & R2 conversion rates

Hiring funnel visualization

Campus Performance

Compare recruitment success across campuses.

Candidate Pipeline

Monitor stage progress and identify delayed candidates.

Job Market Demand

Analyze external hiring demand by role and location.

Forecasting & Insights

Predict hiring outcomes and identify pipeline bottlenecks.

Looker Studio Analytics

Advanced BI dashboards provide:

Hiring funnel visualization

College vs Offer heatmap

Graduation year distribution

Degree distribution

Offer trends

This enables strategic recruitment decision making.

Running the Project Locally
1️⃣ Install Node.js (v18+ recommended)

Check Node version:

node -v
2️⃣ Clone the Repository
git clone https://github.com/your-username/nineleaps-campus-hiring.git

Navigate to project folder:

cd nineleaps-campus-hiring
3️⃣ Install Dependencies
npm install
4️⃣ Add Google API Credentials

Place your credentials.json file inside the project root.

This enables access to Google Sheets API.

5️⃣ Run the Server
node server.js

Server will start at:

http://localhost:3000
Future Improvements

Planned enhancements for the platform include:

Integration with a production database (PostgreSQL / BigQuery)

Machine learning models for candidate success prediction

Resume parsing automation

Automated interview scheduling

Recruiter performance analytics

Real-time recruitment alerts

License

This project is created for educational and demonstration purposes to showcase data engineering, analytics, and full-stack development capabilities.



Developed as part of a Data Engineering & Analytics Project focused on building a real-world hiring intelligence platform.
