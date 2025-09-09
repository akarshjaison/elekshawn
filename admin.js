document.addEventListener("DOMContentLoaded", () => {
    displayCandidates();
    checkElectionStatus();
});

// Add candidate with name, department, and image
function addCandidate() {
    const name = document.getElementById("candidateName").value.trim();
    const dept = document.getElementById("candidateDept").value.trim();
    const image = document.getElementById("candidateImage").value.trim();

    if (!name || !dept || !image) return alert("Please enter all fields");

    const candidates = JSON.parse(localStorage.getItem("candidates")) || [];
    candidates.push({ name, votes: 0, department: dept, image });
    localStorage.setItem("candidates", JSON.stringify(candidates));

    document.getElementById("candidateName").value = "";
    document.getElementById("candidateDept").value = "";
    document.getElementById("candidateImage").value = "";

    displayCandidates();
}

// Display candidates with votes
function displayCandidates() {
    const candidateList = document.getElementById("candidateList");
    candidateList.innerHTML = "";
    const candidates = JSON.parse(localStorage.getItem("candidates")) || [];

    candidates.forEach(candidate => {
        const li = document.createElement("li");
        li.innerHTML = `
            <img src="images/${candidate.image}" alt="${candidate.name}" class="candidate-img">
            <span>${candidate.name} (${candidate.department}) - ${candidate.votes} votes</span>
        `;
        candidateList.appendChild(li);
    });
}

// Close election
function closeElection() {
    localStorage.setItem("electionStatus", "closed");
    displayResults();
    document.getElementById("closeElectionBtn").disabled = true;
}

// Display final results
function displayResults() {
    const resultsSection = document.getElementById("resultsSection");
    const resultsList = document.getElementById("resultsList");
    resultsList.innerHTML = "";

    const candidates = JSON.parse(localStorage.getItem("candidates")) || [];
    if (!candidates.length) {
        resultsList.innerHTML = "<li>No candidates available</li>";
        return;
    }

    const maxVotes = Math.max(...candidates.map(c => c.votes));
    candidates.forEach(c => {
        const li = document.createElement("li");
        li.innerHTML = `
            <img src="images/${c.image}" alt="${c.name}" class="candidate-img">
            <span>${c.name} (${c.department}) - ${c.votes} votes</span>
        `;
        if (c.votes === maxVotes && maxVotes > 0) li.classList.add("winner");
        resultsList.appendChild(li);
    });

    resultsSection.style.display = "block";
}

// Download election report
function downloadElectionReport() {
    const candidates = JSON.parse(localStorage.getItem("candidates")) || [];
    const electionStatus = localStorage.getItem("electionStatus") || "open";
    const maxVotes = candidates.length ? Math.max(...candidates.map(c => c.votes)) : 0;

    let htmlContent = `
        <html>
        <head>
            <title>ElekShawn Election Report</title>
            <style>
                body { font-family: Arial; padding: 20px; }
                h1 { text-align:center; }
                table { width: 80%; margin:20px auto; border-collapse: collapse; }
                th, td { border:1px solid #ccc; padding:10px; text-align:center; }
                th { background-color:#3498db; color:white; }
                .winner { background-color:#2ecc71; color:white; font-weight:bold; }
            </style>
        </head>
        <body>
            <h1>ElekShawn Election Report</h1>
            <p style="text-align:center;">Election Status: ${electionStatus.toUpperCase()}</p>
            <table>
                <tr>
                    <th>Candidate</th>
                    <th>Department</th>
                    <th>Votes</th>
                </tr>
    `;

    candidates.forEach(c => {
        const winnerClass = (c.votes === maxVotes && maxVotes > 0) ? "winner" : "";
        htmlContent += `
            <tr class="${winnerClass}">
                <td>${c.name}</td>
                <td>${c.department}</td>
                <td>${c.votes}</td>
            </tr>
        `;
    });

    htmlContent += `</table></body></html>`;

    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = "ElekShawnElectionReport.html";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Reset election (keep candidates)
function resetElection() {
    let candidates = JSON.parse(localStorage.getItem("candidates")) || [];
    candidates = candidates.map(c => ({ ...c, votes: 0 }));
    localStorage.setItem("candidates", JSON.stringify(candidates));
    localStorage.setItem("electionStatus", "open");

    document.getElementById("closeElectionBtn").disabled = false;
    displayCandidates();
}

// Full reset (clear everything)
function fullResetElection() {
    localStorage.clear();
    location.reload();
}

// Logout
function logout() {
    window.location.href = "login.html";
}
