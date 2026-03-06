let funnelChartInstance = null; // Prevent multiple charts

function loadSection(section, element) {

  const content = document.getElementById("content-area");

  // Remove active class
  document.querySelectorAll(".sidebar li").forEach(li => {
    li.classList.remove("active");
  });

  // Add active class
  if (element) {
    element.classList.add("active");
  }

  switch(section) {

    case "dashboard":
      content.innerHTML = `
        <h2>Dashboard Overview</h2>

        <div class="card-grid">
          <div class="card">
            <h3>Total Candidates</h3>
            <p id="total">Loading...</p>
          </div>

          <div class="card">
            <h3>Offers Released</h3>
            <p id="offers">Loading...</p>
          </div>

          <div class="card">
            <h3>Offer Rate</h3>
            <p id="offerRate">Loading...</p>
          </div>

          <div class="card">
            <h3>R1 Conversion</h3>
            <p id="r1Conversion">Loading...</p>
          </div>

          <div class="card">
            <h3>R2 Conversion</h3>
            <p id="r2Conversion">Loading...</p>
          </div>
        </div>

        <canvas id="funnelChart" height="120"></canvas>
      `;

      loadDashboardData();
      break;

    case "college":
  content.innerHTML = `
    <h2>Campus Performance Metrics</h2>
    <table id="collegeTable">
      <tr>
        <th>College</th>
        <th>Total</th>
        <th>Offers</th>
        <th>Offer %</th>
      </tr>
    </table>
  `;

  fetch("/college-data")
    .then(res => res.json())
    .then(data => {
      const table = document.getElementById("collegeTable");

      data.forEach(row => {
        table.innerHTML += `
          <tr>
            <td>${row.college}</td>
            <td>${row.total}</td>
            <td>${row.offers}</td>
            <td>${row.offerRate}%</td>
          </tr>
        `;
      });
    });

  break;


    case "pipeline":
  content.innerHTML = `
    <h2>Candidate Pipeline Status</h2>

    <div class="card-grid">
      <div class="card"><h3>Test Passed</h3><p id="testCount"></p></div>
      <div class="card"><h3>R1 Passed</h3><p id="r1Count"></p></div>
      <div class="card"><h3>R2 Passed</h3><p id="r2Count"></p></div>
      <div class="card"><h3>Offers</h3><p id="offerCount"></p></div>
    </div>

    <h3>Delayed Candidates (>7 Days)</h3>
    <ul id="delayedList"></ul>
    
  `;

  fetch("/pipeline-data")
    .then(res => res.json())
    .then(data => {

      document.getElementById("testCount").innerText = data.stageCounts.test;
      document.getElementById("r1Count").innerText = data.stageCounts.r1;
      document.getElementById("r2Count").innerText = data.stageCounts.r2;
      document.getElementById("offerCount").innerText = data.stageCounts.offered;

      const list = document.getElementById("delayedList");

      if (data.delayedCandidates.length === 0) {
        list.innerHTML = "<li>No delayed candidates 🎉</li>";
      } else {
        data.delayedCandidates.forEach(candidate => {
          list.innerHTML += `
            <li>
              ${candidate.name} – ${candidate.stage} – ${candidate.days} days
            </li>
          `;
        });
      }

    });

  break;


    case "jobs":
  content.innerHTML = `
    <h2>External Job Market Demand</h2>

    <div class="card-grid">
      <div class="card">
        <h3>Total Market Openings</h3>
        <p id="totalOpenings"></p>
      </div>
    </div>

    <canvas id="rolesChart" height="120"></canvas>
    <canvas id="locationsChart" height="120"></canvas>
  `;

  fetch("/job-demand-data")
    .then(res => res.json())
    .then(data => {

      document.getElementById("totalOpenings").innerText =
        data.totalOpenings;

      const roleLabels = data.topRoles.map(r => {
  return r[0].length > 20
    ? r[0].substring(0, 20) + "..."
    : r[0];
});

const roleValues = data.topRoles.map(r => r[1]);


      const locationLabels = data.topLocations.map(l => l[0]);
      const locationValues = data.topLocations.map(l => l[1]);

     new Chart(document.getElementById("rolesChart"), {
  type: "bar",
  data: {
    labels: roleLabels,
    datasets: [{
      label: "Top Roles",
      data: roleValues,
      backgroundColor: "#10b981"
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: false }
      
    },tooltip: {
  callbacks: {
    title: function(context) {
      return data.topRoles[context[0].dataIndex][0];
    }
  }
}
,
    scales: {
      x: {
        ticks: {
          maxRotation: 0,
          minRotation: 0
        }
      }
    }
  }
});


      new Chart(document.getElementById("locationsChart"), {
        type: "bar",
        data: {
          labels: locationLabels,
          datasets: [{
            label: "Top Locations",
            data: locationValues,
            backgroundColor: "#f59e0b"
          }]
        }
      });

    });

  break;

    case "forecast":
  content.innerHTML = `
    <h2>Offer Volume Forecasting</h2>

    <div class="card-grid">
      <div class="card">
        <h3>Projected Offers</h3>
        <p id="projected"></p>
      </div>

      <div class="card">
        <h3>Required Pipeline for Target</h3>
        <p id="required"></p>
      </div>

      <div class="card">
        <h3>R1 Conversion</h3>
        <p id="r1Forecast"></p>
      </div>

      <div class="card">
        <h3>R2 Conversion</h3>
        <p id="r2Forecast"></p>
      </div>

      <div class="card">
        <h3>Offer Conversion</h3>
        <p id="offerForecast"></p>
      </div>
    </div>

    <h3 id="bottleneck"></h3>
  `;

  fetch("/forecast-data")
    .then(res => res.json())
    .then(data => {

      document.getElementById("projected").innerText = data.projectedOffers;
      document.getElementById("required").innerText = data.requiredPipeline;
      document.getElementById("r1Forecast").innerText = data.r1Rate + "%";
      document.getElementById("r2Forecast").innerText = data.r2Rate + "%";
      document.getElementById("offerForecast").innerText = data.offerRate + "%";

      const bottleneckText = document.getElementById("bottleneck");
      bottleneckText.innerText = "⚠️ " + data.bottleneck;

      if (data.bottleneck !== "Pipeline healthy") {
        bottleneckText.style.color = "red";
      }

    });

  break;


    case "admin":
      content.innerHTML = `
        <h2>Admin Control Panel</h2>
        <button class="btn">Add Recruiter</button>
        <button class="btn">Upload Candidate CSV</button>
      `;
      break;
  }
}

function loadDashboardData() {

  fetch("/dashboard-data")
    .then(res => res.json())
    .then(data => {

      document.getElementById("total").innerText = data.total;
      document.getElementById("offers").innerText = data.offers;
      document.getElementById("offerRate").innerText = data.offerRate + "%";
      document.getElementById("r1Conversion").innerText = data.r1Conversion + "%";
      document.getElementById("r2Conversion").innerText = data.r2Conversion + "%";

      const ctx = document.getElementById("funnelChart");

      // Destroy previous chart if exists
      if (funnelChartInstance) {
        funnelChartInstance.destroy();
      }

      funnelChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: ['Test Pass', 'R1 Pass', 'R2 Pass', 'Offers'],
          datasets: [{
            label: 'Hiring Funnel',
            data: [
              data.testPass,
              data.r1Pass,
              data.r2Pass,
              data.offers
            ],
            backgroundColor: '#3b82f6'
          }]
        },
        options: {
          responsive: true,
          plugins: {
            legend: { display: false }
          }
        }
      });

    })
    .catch(error => {
      console.error("Dashboard fetch error:", error);
    });
}

window.onload = function() {
  loadSection('dashboard');
};

// Sidebar toggle
document.getElementById("toggleSidebar").onclick = function() {
  document.getElementById("sidebar").classList.toggle("collapsed");
};

// Profile dropdown
document.getElementById("profileToggle").onclick = function() {
  const menu = document.getElementById("profileMenu");
  menu.style.display = menu.style.display === "block" ? "none" : "block";
};

// Theme toggle
document.getElementById("themeToggle").onclick = function() {
  document.body.classList.toggle("dark");
};

// Logout
function logout() {
  window.location.href = "index.html";
}