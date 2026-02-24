from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.chrome.options import Options
from webdriver_manager.chrome import ChromeDriverManager
import pandas as pd
import time
from datetime import datetime

# Chrome options (important for Linux)
options = Options()
options.add_argument("--start-maximized")
options.add_argument("--no-sandbox")
options.add_argument("--disable-dev-shm-usage")

# Auto install matching ChromeDriver
driver = webdriver.Chrome(
    service=Service(ChromeDriverManager().install()),
    options=options
)

# Target website
driver.get("https://internshala.com/jobs/software-development-jobs")

time.sleep(5)

jobs = []

job_cards = driver.find_elements(By.CLASS_NAME, "individual_internship")

for job in job_cards[:20]:

    try:
        role = job.find_element(By.CLASS_NAME, "job-title-href").text
    except:
        role = "Unknown"

    try:
        company = job.find_element(By.CLASS_NAME, "company-name").text
    except:
        company = "Unknown"

    try:
        location = job.find_element(By.CLASS_NAME, "locations").text
    except:
        location = "Unknown"

    jobs.append([
        role,
        company,
        location,
        datetime.now(),
        1,
        "Internshala"
    ])

driver.quit()

df = pd.DataFrame(jobs, columns=[
    "role",
    "company",
    "location",
    "posted_date",
    "openings",
    "source"
])

df.to_csv("job_demand_scraped.csv", index=False)

print("Scraping completed successfully.")
