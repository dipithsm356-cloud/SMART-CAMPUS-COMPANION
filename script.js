// this function is used on the campus updates page
function filterUpdates() {
  var updateFilter = document.getElementById("updateFilter");
  if (updateFilter == null) {
    return;
  }

  var selectedCategory = updateFilter.value;
  var updateCards = document.querySelectorAll(".update-card");

  for (var i = 0; i < updateCards.length; i++) {
    var cardCategory = updateCards[i].getAttribute("data-category");
    if (selectedCategory == "All" || selectedCategory == cardCategory) {
      updateCards[i].style.display = "block";
    } else {
      updateCards[i].style.display = "none";
    }
  }
}

// sample locations used by the campus navigation page
var locationList = [
  { name: "Room 204", type: "Classroom", block: "Block A", floor: "2nd floor", directions: "Block A, 2nd floor, next to the staircase." },
  { name: "Room 301", type: "Classroom", block: "Block A", floor: "3rd floor", directions: "Block A, 3rd floor, opposite the lift." },
  { name: "Computer Lab 1", type: "Lab", block: "Block B", floor: "1st floor", directions: "Block B, 1st floor, near the department office." },
  { name: "Computer Lab 3", type: "Lab", block: "Block B", floor: "2nd floor", directions: "Block B, 2nd floor, turn left after the staircase." },
  { name: "CSE Department", type: "Department", block: "Block B", floor: "2nd floor", directions: "Block B, 2nd floor, end of the main corridor." },
  { name: "ECE Department", type: "Department", block: "Block C", floor: "2nd floor", directions: "Block C, 2nd floor, beside Seminar Hall." },
  { name: "Library", type: "Other", block: "Block C", floor: "1st floor", directions: "Block C, 1st floor, opposite the main entrance." },
  { name: "Canteen", type: "Other", block: "Main Area", floor: "Ground floor", directions: "Near the campus ground entrance, behind Block A." },
  { name: "Sports Ground", type: "Other", block: "South Side", floor: "Ground floor", directions: "South side of the campus, outside Block C." },
  { name: "Examination Office", type: "Department", block: "Block A", floor: "Ground floor", directions: "Block A, ground floor, near the reception." },
  { name: "Seminar Hall", type: "Other", block: "Block A", floor: "3rd floor", directions: "Block A, 3rd floor, beside Room 301." }
];

// this function searches for locations
function searchLocations() {
  var searchInput = document.getElementById("locationSearch");
  var typeSelect = document.getElementById("locationType");
  var resultArea = document.getElementById("locationResults");

  if (searchInput == null || typeSelect == null || resultArea == null) {
    return;
  }

  var searchText = searchInput.value.toLowerCase();
  var selectedType = typeSelect.value;
  var results = [];

  for (var i = 0; i < locationList.length; i++) {
    var location = locationList[i];
    var nameMatches = location.name.toLowerCase().indexOf(searchText) != -1;
    var typeMatches = selectedType == "All" || location.type == selectedType;

    if (nameMatches && typeMatches) {
      results.push(location);
    }
  }

  if (results.length == 0) {
    resultArea.innerHTML = "<p><b>No location found</b></p>";
    return;
  }

  var resultText = "";
  for (var j = 0; j < results.length; j++) {
    resultText = resultText +
      "<div class=\"location-card\">" +
      "<h3>" + results[j].name + "</h3>" +
      "<p><b>Type:</b> " + results[j].type + " | <b>Block:</b> " + results[j].block + " | <b>Floor:</b> " + results[j].floor + "</p>" +
      "<p>" + results[j].directions + "</p>" +
      "</div>";
  }
  resultArea.innerHTML = resultText;
}

// this function filters the facility table
function filterFacilities() {
  var facilityFilter = document.getElementById("facilityFilter");
  if (facilityFilter == null) {
    return;
  }

  var selectedStatus = facilityFilter.value;
  var tableRows = document.querySelectorAll("#facilityTable tbody tr");

  for (var i = 0; i < tableRows.length; i++) {
    var rowStatus = tableRows[i].getAttribute("data-status");
    if (selectedStatus == "All" || selectedStatus == rowStatus) {
      tableRows[i].style.display = "table-row";
    } else {
      tableRows[i].style.display = "none";
    }
  }
}

// this function validates and submits an issue report
function submitIssue(event) {
  event.preventDefault();

  var studentName = document.getElementById("studentName").value.trim();
  var issueType = document.getElementById("issueType").value;
  var issueLocation = document.getElementById("issueLocation").value.trim();
  var issueDescription = document.getElementById("issueDescription").value.trim();
  var formMessage = document.getElementById("formMessage");

  if (studentName == "" || issueType == "" || issueLocation == "" || issueDescription == "") {
    formMessage.textContent = "Please fill in all fields.";
    formMessage.className = "error-message";
    return;
  }

  var reports = localStorage.getItem("campusReports");
  var reportList = [];
  if (reports != null) {
    reportList = JSON.parse(reports);
  }

  var newReport = {
    name: studentName,
    type: issueType,
    location: issueLocation,
    description: issueDescription,
    date: new Date().toLocaleString(),
    status: "Pending"
  };

  reportList.push(newReport);
  localStorage.setItem("campusReports", JSON.stringify(reportList));

  formMessage.textContent = "Your issue has been submitted successfully! Campus management will review it.";
  formMessage.className = "success-message";
  document.getElementById("issueForm").reset();
}

// this function displays reports on the management dashboard
function showReports() {
  var reportTableArea = document.getElementById("reportTableArea");
  if (reportTableArea == null) {
    return;
  }

  var reports = localStorage.getItem("campusReports");
  var reportList = [];
  if (reports != null) {
    reportList = JSON.parse(reports);
  }

  var totalReports = reportList.length;
  var pendingCount = 0;
  var resolvedCount = 0;

  for (var i = 0; i < reportList.length; i++) {
    if (reportList[i].status == "Pending") {
      pendingCount = pendingCount + 1;
    }
    if (reportList[i].status == "Resolved") {
      resolvedCount = resolvedCount + 1;
    }
  }

  document.getElementById("totalReports").textContent = totalReports;
  document.getElementById("pendingReports").textContent = pendingCount;
  document.getElementById("resolvedReports").textContent = resolvedCount;

  if (reportList.length == 0) {
    reportTableArea.innerHTML = "<p><b>No reports submitted yet.</b></p>";
    return;
  }

  var tableText = "<div class=\"table-box\"><table>";
  tableText = tableText +
    "<thead><tr><th>No.</th><th>Student Name</th><th>Issue Type</th><th>Location</th>" +
    "<th>Description</th><th>Date</th><th>Status</th><th>Action</th></tr></thead><tbody>";

  for (var j = 0; j < reportList.length; j++) {
    tableText = tableText +
      "<tr>" +
      "<td>" + (j + 1) + "</td>" +
      "<td>" + reportList[j].name + "</td>" +
      "<td>" + reportList[j].type + "</td>" +
      "<td>" + reportList[j].location + "</td>" +
      "<td>" + reportList[j].description + "</td>" +
      "<td>" + reportList[j].date + "</td>" +
      "<td><select class=\"status-select\" data-index=\"" + j + "\">" +
      "<option value=\"Pending\"" + (reportList[j].status == "Pending" ? " selected" : "") + ">Pending</option>" +
      "<option value=\"In Progress\"" + (reportList[j].status == "In Progress" ? " selected" : "") + ">In Progress</option>" +
      "<option value=\"Resolved\"" + (reportList[j].status == "Resolved" ? " selected" : "") + ">Resolved</option>" +
      "</select></td>" +
      "<td><button type=\"button\" class=\"delete-button\" data-index=\"" + j + "\">Delete</button></td>" +
      "</tr>";
  }

  tableText = tableText + "</tbody></table></div>";
  reportTableArea.innerHTML = tableText;

  var statusSelects = document.querySelectorAll(".status-select");
  for (var k = 0; k < statusSelects.length; k++) {
    statusSelects[k].addEventListener("change", function () {
      var index = parseInt(this.getAttribute("data-index"));
      reportList[index].status = this.value;
      localStorage.setItem("campusReports", JSON.stringify(reportList));
      showReports();
    });
  }

  var deleteButtons = document.querySelectorAll(".delete-button");
  for (var m = 0; m < deleteButtons.length; m++) {
    deleteButtons[m].addEventListener("click", function () {
      var index = parseInt(this.getAttribute("data-index"));
      var confirmDelete = confirm("Delete this report?");
      if (confirmDelete) {
        reportList.splice(index, 1);
        localStorage.setItem("campusReports", JSON.stringify(reportList));
        showReports();
      }
    });
  }
}

// set up buttons and page features after the page loads
window.onload = function () {
  var updateFilter = document.getElementById("updateFilter");
  if (updateFilter != null) {
    updateFilter.addEventListener("change", filterUpdates);
  }

  var searchLocationButton = document.getElementById("searchLocationButton");
  if (searchLocationButton != null) {
    searchLocationButton.addEventListener("click", searchLocations);
  }

  var locationSearch = document.getElementById("locationSearch");
  if (locationSearch != null) {
    locationSearch.addEventListener("keyup", searchLocations);
  }

  var locationType = document.getElementById("locationType");
  if (locationType != null) {
    locationType.addEventListener("change", searchLocations);
  }

  var facilityFilter = document.getElementById("facilityFilter");
  if (facilityFilter != null) {
    facilityFilter.addEventListener("change", filterFacilities);
  }

  var issueForm = document.getElementById("issueForm");
  if (issueForm != null) {
    issueForm.addEventListener("submit", submitIssue);
  }

  showReports();
};
