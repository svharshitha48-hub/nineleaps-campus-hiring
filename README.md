# Nineleaps Campus Hiring Analytics System

A full-stack Talent Acquisition Analytics platform built to track, analyze, and optimize the end-to-end campus recruitment process.

This project simulates a real-world recruitment tracking system used by Talent Acquisition teams to monitor hiring funnels, college performance, offer forecasting, and market demand.

---

## 🚀 Tech Stack

Frontend:
- HTML
- CSS
- JavaScript (Chart.js)

Backend:
- Node.js
- Express.js

Database:
- Google Sheets (as cloud database)

ETL & Data Processing:
- Python (Pandas)
- Selenium (Job scraping)
- Google Apps Script (Automation)

Version Control:
- Git & GitHub

---

## 📊 Features

### 1️⃣ Candidate Tracking
- Auto-generated candidate IDs
- Stage tracking (Test → R1 → R2 → Offer)
- Manual status updates
- Delay detection (> 7 days)

### 2️⃣ College Performance Analytics
- Offer rate per college
- Tier-based segmentation
- Target vs achieved comparison

### 3️⃣ Hiring Funnel Dashboard
- Total candidates
- Conversion rates (R1, R2, Offer)
- Funnel visualization
- Bottleneck detection

### 4️⃣ Job Market Demand Analysis
- Scraped job postings (Internshala / LinkedIn simulation)
- Role demand analytics
- Location-based insights
- Total market openings

### 5️⃣ Forecasting Engine
- Offer volume projection
- Required pipeline calculation
- Stage drop-off analysis

---

## 🔄 System Architecture

Google Form  
↓  
raw_registration (Google Sheets)  
↓ (Apps Script automation)  
stage_tracking  
↓  
Node.js API  
↓  
Dashboard  

External Job Data  
↓ (Selenium Scraper)  
CSV  
↓ (Python ETL)  
job_demand sheet  
↓  
Dashboard Analytics  

---

## 🛠 How To Run Locally

### 1️⃣ Install Node.js (v18+ recommended)

Check version: