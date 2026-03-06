**Nineleaps Campus Hiring Analytics and
Automation System**


This project implements a full■stack recruitment analytics platform designed to track, analyze, and
optimize the complete campus hiring lifecycle. The system centralizes recruitment data, automates
candidate tracking, and generates analytical insights that help Talent Acquisition teams make
data■driven hiring decisions.

The platform simulates a real■world recruitment operations environment where candidates
progress through multiple evaluation stages including online tests and interviews before final offer
release. The system integrates automation, data engineering pipelines, operational dashboards,
and analytical reporting to convert recruitment data into actionable intelligence.
Technology Stack
Layer Technologies Used
Frontend HTML, CSS, JavaScript, Chart.js
Backend Node.js, Express.js
Data Storage Google Sheets (Cloud■based operational datastore)
Data Engineering Python (Pandas), Selenium Web Scraper
Automation Google Apps Script
Analytics Looker Studio
Version Control Git and GitHub
Core Functional Modules
Candidate Pipeline Management
The system automatically generates unique candidate identifiers and tracks candidate progress
through the recruitment pipeline. The stages included in the pipeline are:
Online Test → R1 Interview → R2 Interview → Offer Release
Recruiters can update candidate progress directly in the system while the platform continuously
monitors stage transitions and flags candidates that remain in a stage longer than expected.
Campus Performance Analytics
The platform provides insights into hiring performance across participating colleges. Metrics include
total candidate participation, offer conversion rates by college, and comparison across college tiers.
This analysis helps recruitment teams identify institutions that consistently produce high■quality
candidates.
Hiring Funnel Analytics
A recruitment funnel dashboard visualizes candidate progression through each hiring stage. The
system calculates conversion metrics such as test pass rate, R1 conversion rate, R2 conversion
rate, and final offer rate. These metrics allow hiring teams to identify pipeline bottlenecks and
optimize recruitment strategies.
External Job Market Demand Analysis
The system integrates simulated job market data collected using automated web scraping. This
dataset provides insights into industry demand across roles and locations. By combining this
information with campus hiring data, organizations can align their recruitment strategy with broader
market demand.
Hiring Forecasting Engine
Based on existing pipeline conversion rates, the forecasting module estimates the number of offers
likely to be generated from the current pipeline. The system can also calculate the number of
candidates required to reach specific hiring targets. This capability assists recruitment teams in
planning future hiring campaigns.
System Architecture
Candidate Data Pipeline
Google Form (Candidate Registration) → Raw Registration Dataset → Google Apps Script
Automation → Stage Tracking Dataset → Python ETL Cleaning Pipeline → Cleaned Analytics
Dataset → Node.js API Layer → Web Dashboard and Looker Studio Analytics
External Job Market Data Pipeline
Job Listings → Selenium Scraper → CSV Dataset → Python Data Processing Pipeline → Job
Demand Dataset → Market Demand Analytics Dashboard
Automation Workflows
The system includes multiple automated workflows that reduce manual recruitment operations.
These include automatic candidate ID generation, automated stage tracking updates, automated
email notifications when offers are released, and ETL pipelines that prepare analytics■ready
datasets before dashboard updates.
Dashboard Modules
Dashboard Overview
Displays key hiring metrics including total candidates in the pipeline, number of offers released,
conversion rates across stages, and hiring funnel visualization.
Campus Performance
Provides comparative analysis across colleges participating in the recruitment process.
Candidate Pipeline Monitoring
Displays stage■wise candidate counts and highlights candidates that are delayed in the
recruitment pipeline.
Job Market Demand Analysis
Analyzes job market demand across roles and geographic locations using scraped datasets.
Forecasting and Insights
Predicts hiring outcomes based on pipeline conversion metrics and identifies potential recruitment
bottlenecks.


Running the Project Locally
Step 1 – Install Node.js (version 18 or later recommended)
Verify installation using the command: node -v
Step 2 – Clone the repository
git clone https://github.com/your-username/nineleaps-campus-hiring.git
Step 3 – Navigate to the project directory
cd nineleaps-campus-hiring
Step 4 – Install project dependencies
npm install
Step 5 – Configure Google API credentials
Place the credentials.json file in the project root directory to enable Google Sheets API access.
Step 6 – Start the application
node server.js
The application will run locally at http://localhost:3000 where the recruitment dashboard can be
accessed.
Future Enhancements
Future development of the platform may include integration with production■grade databases such
as PostgreSQL or BigQuery, machine learning models for candidate success prediction, automated
resume parsing and ranking, interview scheduling automation, recruiter performance analytics, and
real■time alerts for pipeline delays.
License
This project is developed for educational and demonstration purposes to showcase the integration
of data engineering, analytics, and full■stack development in recruitment intelligence systems.
