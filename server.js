const express = require("express");
const path = require("path");
const { google } = require("googleapis");
const { exec } = require("child_process");   

const app = express();

app.use(express.json());
app.use(express.static("public"));

const PORT = 3000;

/* =========================
   GOOGLE SHEETS SETUP
========================= */
console.log("THIS IS THE ACTIVE SERVER FILE ");

const auth = new google.auth.GoogleAuth({
  keyFile: path.join(__dirname, "credentials.json"),
  scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
});

const sheets = google.sheets({ version: "v4", auth });

const SPREADSHEET_ID = "1pq7Gl9ytSh7ovr5NDXHcJ-hXvfk5BVBUQyX0gt-KN7I";

/* =========================
   LOGIN API
========================= */

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (email === "admin@nineleaps.com" && password === "1234") {
    res.json({ success: true });
  } else {
    res.json({ success: false });
  }
});

/* =========================
   DASHBOARD DATA API
========================= */

app.get("/dashboard-data", async (req, res) => {
  try {

    console.log("Fetching full sheet data...");

    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID,
      range: "stage_tracking!A2:O2000",
    });

    const rows = response.data.values || [];

    let total = rows.length;
    let testPass = 0;
    let r1Pass = 0;
    let r2Pass = 0;
    let offers = 0;

    rows.forEach(row => {
      if (row[7] === "Passed") testPass++;
      if (row[9] === "Passed") r1Pass++;
      if (row[11] === "Passed") r2Pass++;
      if (row[13] === "Offered") offers++;
    });

    let offerRate = total > 0 ? ((offers / total) * 100).toFixed(1) : 0;
    let r1Conversion = testPass > 0 ? ((r1Pass / testPass) * 100).toFixed(1) : 0;
    let r2Conversion = r1Pass > 0 ? ((r2Pass / r1Pass) * 100).toFixed(1) : 0;

// =====================
// EXTRA ANALYTICS
// =====================

let totalTime = 0;
let offerCountForTime = 0;
let monthlyOffers = {};
let collegeOffers = {};

rows.forEach(row => {

  const college = row[3];
  const testDate = row[8];
  const offerDate = row[14];
  const offerStatus = row[13];

  // Avg Time to Hire
  if (offerStatus === "Offered" && testDate && offerDate) {
    const t1 = new Date(testDate);
    const t2 = new Date(offerDate);

    const diff = (t2 - t1) / (1000 * 60 * 60 * 24);
    if (!isNaN(diff)) {
      totalTime += diff;
      offerCountForTime++;
    }
  }

  // Monthly Offers
  if (offerStatus === "Offered" && offerDate) {
    const month = new Date(offerDate).toLocaleString("default", { month: "short" });
    if (!monthlyOffers[month]) monthlyOffers[month] = 0;
    monthlyOffers[month]++;
  }

  // College Offers
  if (offerStatus === "Offered") {
    if (!collegeOffers[college]) collegeOffers[college] = 0;
    collegeOffers[college]++;
  }

});

let avgTimeToHire = offerCountForTime > 0
  ? Math.round(totalTime / offerCountForTime)
  : 0;

res.json({
  total,
  testPass,
  r1Pass,
  r2Pass,
  offers,
  offerRate,
  r1Conversion,
  r2Conversion,
  avgTimeToHire,
  monthlyOffers,
  collegeOffers
});
  }
  
  catch (err) {
    console.error("Google API Error:", err.message);
    res.status(500).send("Google Sheets fetch error");
  }
});
app.get("/college-data", async (req, res) => {
  try {

    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID,
      range: "stage_tracking!A2:O2000",
    });

    const rows = response.data.values || [];

    const collegeStats = {};

    rows.forEach(row => {
      const college = row[3]; // college_name column
      const offerStatus = row[13];

      if (!collegeStats[college]) {
        collegeStats[college] = {
          total: 0,
          offers: 0
        };
      }

      collegeStats[college].total++;

      if (offerStatus === "Offered") {
        collegeStats[college].offers++;
      }
    });

    const result = Object.keys(collegeStats).map(college => {
      const total = collegeStats[college].total;
      const offers = collegeStats[college].offers;
      const offerRate = total > 0 ? ((offers / total) * 100).toFixed(1) : 0;

      return {
        college,
        total,
        offers,
        offerRate
      };
    });

    res.json(result);

  } catch (err) {
    console.error(err);
    res.status(500).send("College analytics error");
  }
});
app.get("/pipeline-data", async (req, res) => {
  try {

    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID,
      range: "stage_tracking!A2:O2000",
    });

    const rows = response.data.values || [];

    let stageCounts = {
      test: 0,
      r1: 0,
      r2: 0,
      offered: 0
    };

    let delayedCandidates = [];

    const today = new Date();

    rows.forEach(row => {

      const name = row[1];
      const testStatus = row[7];
      const r1Status = row[9];
      const r2Status = row[11];
      const offerStatus = row[13];

      const r1Date = row[10];
      const r2Date = row[12];

      // Stage counting
      if (testStatus === "Passed") stageCounts.test++;
      if (r1Status === "Passed") stageCounts.r1++;
      if (r2Status === "Passed") stageCounts.r2++;
      if (offerStatus === "Offered") stageCounts.offered++;

      // Delay detection (more than 7 days)
      if (r1Status === "Pending" && r1Date) {
        const stageDate = new Date(r1Date);
        const diffDays = (today - stageDate) / (1000 * 60 * 60 * 24);

        if (diffDays > 7) {
          delayedCandidates.push({
            name,
            stage: "R1",
            days: Math.floor(diffDays)
          });
        }
      }

      if (r2Status === "Pending" && r2Date) {
        const stageDate = new Date(r2Date);
        const diffDays = (today - stageDate) / (1000 * 60 * 60 * 24);

        if (diffDays > 7) {
          delayedCandidates.push({
            name,
            stage: "R2",
            days: Math.floor(diffDays)
          });
        }
      }

    });

    res.json({
      stageCounts,
      delayedCandidates
    });

  } catch (err) {
    console.error(err);
    res.status(500).send("Pipeline analytics error");
  }
});
app.get("/forecast-data", async (req, res) => {
  try {

    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID,
      range: "stage_tracking!A2:O2000",
    });

    const rows = response.data.values || [];

    let total = rows.length;
    let testPass = 0;
    let r1Pass = 0;
    let r2Pass = 0;
    let offers = 0;

    rows.forEach(row => {
      if (row[7] === "Passed") testPass++;
      if (row[9] === "Passed") r1Pass++;
      if (row[11] === "Passed") r2Pass++;
      if (row[13] === "Offered") offers++;
    });

    // Conversion rates
    let r1Rate = testPass > 0 ? r1Pass / testPass : 0;
    let r2Rate = r1Pass > 0 ? r2Pass / r1Pass : 0;
    let offerRate = r2Pass > 0 ? offers / r2Pass : 0;

    // Forecast logic
    let projectedOffers = Math.round(
      testPass * r1Rate * r2Rate * offerRate
    );

    // Target simulation
    let targetOffers = 50; // You can change
    let requiredPipeline = offerRate > 0
      ? Math.ceil(targetOffers / offerRate)
      : 0;

    // Bottleneck detection
    let bottleneck = "";
    if (r1Rate < 0.4) bottleneck = "R1 is major drop-off stage";
    else if (r2Rate < 0.4) bottleneck = "R2 is major drop-off stage";
    else bottleneck = "Pipeline healthy";

    res.json({
      projectedOffers,
      requiredPipeline,
      r1Rate: (r1Rate * 100).toFixed(1),
      r2Rate: (r2Rate * 100).toFixed(1),
      offerRate: (offerRate * 100).toFixed(1),
      bottleneck
    });

  } catch (err) {
    console.error(err);
    res.status(500).send("Forecast error");
  }
});
app.get("/job-demand-data", async (req, res) => {
  try {

    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID,
     range: "job_demand!A2:F2000",

    });

    const rows = response.data.values || [];

    let totalOpenings = 0;
    const roleCount = {};
    const locationCount = {};

    rows.forEach(row => {

      const role = row[0];
      const location = row[2];
      const openings = parseInt(row[4]) || 0;

      totalOpenings += openings;

      if (!roleCount[role]) roleCount[role] = 0;
      roleCount[role] += openings;

      if (!locationCount[location]) locationCount[location] = 0;
      locationCount[location] += openings;
    });

    // Convert to arrays
    const topRoles = Object.entries(roleCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    const topLocations = Object.entries(locationCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    res.json({
      totalOpenings,
      topRoles,
      topLocations
    });

  } catch (err) {
    console.error(err);
    res.status(500).send("Job demand error");
  }
});


/* =========================
   START SERVER
========================= */

console.log("Running ETL scripts before starting server...");

exec("python3 etl_job_upload.py", (err1, stdout1, stderr1) => {

  if (err1) {
    console.error("Job ETL Error:", err1);
    return;
  }

  console.log("Job ETL Completed");

  exec("python3 etl_stage_clean.py", (err2, stdout2, stderr2) => {

    if (err2) {
      console.error("Stage ETL Error:", err2);
      return;
    }

    console.log("Stage ETL Completed");

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });

  });

});


