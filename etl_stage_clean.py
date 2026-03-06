import pandas as pd
import gspread
from oauth2client.service_account import ServiceAccountCredentials

# ------------------------------
# GOOGLE SHEETS AUTH
# ------------------------------
scope = [
    "https://spreadsheets.google.com/feeds",
    "https://www.googleapis.com/auth/drive"
]

creds = ServiceAccountCredentials.from_json_keyfile_name(
    "credentials.json", scope
)

client = gspread.authorize(creds)

sheet = client.open("Nineleaps_Campus_Hiring_Tracker")

# ------------------------------
# LOAD RAW DATA
# ------------------------------
raw_ws = sheet.worksheet("stage_tracking")
data = raw_ws.get_all_records()

df = pd.DataFrame(data)

# ------------------------------
# CLEANING LOGIC
# ------------------------------

# 1️⃣ Trim spaces
for col in df.columns:
    if df[col].dtype == "object":
        df[col] = df[col].astype(str).str.strip()

# 2️⃣ Standardize Names
df["full_name"] = df["full_name"].str.title()

# 3️⃣ Clean Email
df["email"] = df["email"].str.lower()

# 4️⃣ Standardize Degree
df["degree"] = df["degree"].str.upper()

# 5️⃣ Branch cleaning
df["branch"] = df["branch"].str.upper()

# 6️⃣ Graduation year numeric
df["graduation_year"] = pd.to_numeric(
    df["graduation_year"],
    errors="coerce"
)

# 7️⃣ Status columns standardization
status_cols = [
    "test_status",
    "r1_status",
    "r2_status",
    "offer_status"
]

for col in status_cols:
    df[col] = df[col].str.title()
    df[col] = df[col].fillna("Pending")

# 8️⃣ Date formatting
date_cols = [
    "test_date",
    "r1_date",
    "r2_date",
    "offer_date"
]

for col in date_cols:
    df[col] = pd.to_datetime(df[col], errors="coerce")
    df[col] = df[col].dt.strftime("%Y-%m-%d")

# 9️⃣ Drop duplicates
df = df.drop_duplicates(subset=["candidate_id"])

# 🔟 Fill missing candidate_id if any
df["candidate_id"] = df["candidate_id"].fillna("UNKNOWN")

# ------------------------------
# HANDLE cleaned_stage SHEET
# ------------------------------

try:
    clean_ws = sheet.worksheet("cleaned_stage")
except:
    # Create ONLY if not exists
    clean_ws = sheet.add_worksheet(
        title="cleaned_stage",
        rows="2000",
        cols="20"
    )

# Clear existing data but DO NOT delete sheet
clean_ws.clear()

# Upload cleaned data
# Replace ALL NaN / inf values before upload
df = df.replace([float("inf"), float("-inf")], "")
df = df.fillna("")

# Convert everything to string (safest for Sheets)
df = df.astype(str)

# Upload cleaned data
clean_ws.update(
    [df.columns.values.tolist()] + df.values.tolist()
)
print("Stage Tracking Cleaned & Updated Successfully ✅")