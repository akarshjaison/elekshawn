document.addEventListener("DOMContentLoaded", () => {
    checkElectionStatus();
    setInterval(checkElectionStatus, 3000);
});

function checkElectionStatus() {
    const electionStatus = localStorage.getItem("electionStatus") || "open";
    const candidates = JSON.parse(localStorage.getItem("candidates")) || [];
    const candidateList = document.getElementById("candidateList");
    const votingSection = document.getElementById("votingSection");
    const statusMessage = document.getElementById("statusMessage");
    const downloadBtn = document.getElementById("downloadReportBtn");

    if (electionStatus === "closed") {
        downloadBtn.disabled = false; // enable button
    } else {
        downloadBtn.disabled = true;
    }

    candidateList.innerHTML = "";

    if (electionStatus === "closed") {
        votingSection.style.display = "none";
        statusMessage.textContent = "Election Closed. Winner(s) highlighted below.";

        if (!candidates.length) {
            candidateList.innerHTML = "<li>No candidates available</li>";
            return;
        }

        let maxVotes = Math.max(...candidates.map(c => c.votes));
        candidates.forEach(c => {
            const li = document.createElement("li");
            li.innerHTML = `
                <img src="images/${c.image}" alt="${c.name}" class="candidate-img">
                <span>${c.name} (${c.department}) - ${c.votes} votes</span>
            `;
            if (c.votes === maxVotes && maxVotes > 0) li.classList.add("winner");
            candidateList.appendChild(li);
        });

    } else {
        votingSection.style.display = "block";
        statusMessage.textContent = "Election is Open.";

        const user = localStorage.getItem("loggedInUser");
        const hasVoted = localStorage.getItem(`hasVoted_${user}`);

        candidates.forEach(candidate => {
            const li = document.createElement("li");
            if (hasVoted) {
                li.innerHTML = `
                    <img src="images/${candidate.image}" alt="${candidate.name}" class="candidate-img">
                    <span>${candidate.name} (${candidate.department})</span>
                `;
            } else {
                li.innerHTML = `
                    <img src="images/${candidate.image}" alt="${candidate.name}" class="candidate-img">
                    <span>${candidate.name} (${candidate.department})</span>
                    <button onclick="vote('${candidate.name}')">Vote</button>
                `;
            }
            candidateList.appendChild(li);
        });
    }
}

function vote(candidateName) {
    const user = localStorage.getItem("loggedInUser");
    if (localStorage.getItem(`hasVoted_${user}`)) {
        alert("You have already voted!");
        return;
    }

    let candidates = JSON.parse(localStorage.getItem("candidates")) || [];
    candidates = candidates.map(c => {
        if (c.name === candidateName) c.votes += 1;
        return c;
    });

    localStorage.setItem("candidates", JSON.stringify(candidates));
    localStorage.setItem(`hasVoted_${user}`, "true");

    alert("Vote submitted successfully!");
    checkElectionStatus();
}

// Download election report (if election closed)
function downloadElectionReport() {
    const downloadBtn = document.getElementById("downloadReportBtn");
    const electionStatus = localStorage.getItem("electionStatus") || "open"; // <-- define here

    if(electionStatus === "closed"){
        downloadBtn.disabled = false; // enable when closed
    } else {
        downloadBtn.disabled = true;
    }

    const candidates = JSON.parse(localStorage.getItem("candidates")) || [];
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


// Logout
function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
}
