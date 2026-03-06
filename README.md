Campus Hiring Analytics and
Automation System
Nineleaps Campus Hiring Analytics and Automation System
Overview
This project implements a full■stack recruitment analytics platform designed to monitor, analyze, anThe system centralizes recruitment data, automates candidate tracking, and provides analytical insighThe platform simulates how Talent Acquisition teams track candidates from registration through multipIt integrates automated data pipelines, operational dashboards, and analytical reporting to convert Technology Stack
Frontend
HTML
CSS
JavaScript
Chart.js for visualization
Backend
Node.js
Express.js
REST APIs
Data Storage
Google Sheets used as a lightweight cloud database
Data Engineering and ETL
Python (Pandas) for data cleaning and transformation
Selenium for job market data scraping
Google Apps Script for workflow automation
Analytics and Visualization
Looker Studio dashboards
Version Control
Git and GitHub
Key System Capabilities
Candidate Pipeline Tracking
The system automatically generates candidate identifiers and maintains recruitment stage tracking acOnline Test → R1 Interview → R2 Interview → Offer
Recruiters can update candidate progress while the system monitors stage transitions and flags candidCampus Performance Analytics
Recruitment performance can be analyzed across different colleges, including:
Total candidate participation
Offer conversion rate per campus
College tier comparisons
Target versus achieved hiring performance
Hiring Funnel Analytics
The dashboard visualizes candidate progression through each recruitment stage.
It calculates conversion metrics such as test pass rate, R1 conversion, R2 conversion, and final offeThis helps identify recruitment bottlenecks and optimize screening strategies.
External Job Market Demand Analysis
The system incorporates simulated job market data collected through automated scraping.
This provides insights into industry demand by role and location, enabling recruiters to align campusHiring Forecasting Engine
Based on existing pipeline conversion rates, the system estimates:
Projected number of offers
Required pipeline size to meet hiring targets
Drop■off points across recruitment stages
These metrics assist in planning hiring campaigns and adjusting recruitment strategy.
System Architecture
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
cleaned_stage Dataset
↓
Node.js API Layer
↓
Web Dashboard and Looker Studio Analytics
Job Market Data Pipeline
Job Listings (Simulated Sources)
↓
Selenium Web Scraper
↓
CSV Dataset
↓
Python Data Processing Pipeline
↓
job_demand Sheet
↓
Market Demand Analytics Dashboard
Automation
The platform includes several automated workflows:
Automatic candidate ID generation
Candidate stage tracking updates
Automated email notifications for offer release
Data cleaning pipelines executed before dashboard refresh
API■based data delivery to dashboards
Dashboard Modules
Dashboard Overview
Displays high■level recruitment metrics including total candidates, offers released, conversion rateCampus Performance
Compares hiring results across participating colleges.
Candidate Pipeline
Displays stage■wise candidate counts and highlights delayed candidates.
Job Market Demand
Analyzes external hiring demand by role and location.
Forecasting and Insights
Provides predictive hiring insights and identifies pipeline inefficiencies.
Running the Project Locally
1. Install Node.js (version 18 or later recommended)
Verify installation:
node -v
2. Clone the repository
git clone https://github.com/your-username/nineleaps-campus-hiring.git
Navigate to the project directory:
cd nineleaps-campus-hiring
3. Install project dependencies
npm install
4. Configure Google API access
Place the credentials.json file inside the project root directory.
This file enables the application to connect to the Google Sheets API.
5. Start the application
node server.js
The application will start at:
http://localhost:3000
Future Enhancements
Potential improvements include:
Migration from Google Sheets to a production database such as PostgreSQL or BigQuery
Integration of machine learning models to predict candidate success probability
Automated resume parsing and candidate ranking
Interview scheduling automation
Recruiter performance analytics
Real■time alerts for recruitment pipeline delays
License
This project is intended for educational and demonstration purposes and showcases the integration of 
