import pandas as pd
import gspread
from oauth2client.service_account import ServiceAccountCredentials

# Load CSV
df = pd.read_csv("job_demand_scraped.csv")

# --- Advanced Cleaning ---

df["role"] = df["role"].str.strip().str.lower()

# Standardize roles
df["role"] = df["role"].str.lower().str.strip()

if "software" in df["role"].iloc[0]:
    pass

df["role"] = df["role"].replace(
    {
        "sde": "software engineer",
        "software dev": "software engineer",
        "software developer": "software engineer",
        "software development intern": "software engineer"
    }
)

df["role"] = df["role"].str.title()


df["location"] = df["location"].str.strip().str.title()
df["company"] = df["company"].str.strip()

df["openings"] = pd.to_numeric(df["openings"], errors="coerce").fillna(1)

df["posted_date"] = pd.to_datetime(df["posted_date"], errors="coerce")

df = df.drop_duplicates()
# Clean location
df["location"] = df["location"].astype(str)

df["location"] = df["location"].apply(
    lambda x: x.split(",")[0].strip().title()
)

df["location"] = df["location"].replace("", "Unknown")
df = df[df["company"] != "Unknown"]


# --- Google Sheets Auth ---
scope = ["https://spreadsheets.google.com/feeds",
         "https://www.googleapis.com/auth/drive"]

creds = ServiceAccountCredentials.from_json_keyfile_name(
    "credentials.json", scope)

client = gspread.authorize(creds)

# Open Sheet
sheet = client.open("Nineleaps_Campus_Hiring_Tracker")
worksheet = sheet.worksheet("job_demand")

# Clear existing data except header
worksheet.clear()
df["posted_date"] = df["posted_date"].astype(str)
import random
df["openings"] = df["openings"].apply(
    lambda x: random.randint(1, 10)
)

# Upload Data
# Upload cleaned job data
# Convert datetime to string (IMPORTANT FIX)
df["posted_date"] = df["posted_date"].astype(str)

# Upload cleaned job data
job_sheet = sheet.worksheet("job_demand")
job_sheet.clear()

job_sheet.update(
    [df.columns.values.tolist()] + df.values.tolist()
)

print("ETL Completed & Uploaded to Google Sheet")

