const form = document.querySelector("#exceptionForm");
const tableBody = document.querySelector("#tableBody");
const filterIssue = document.querySelector("#filterIssue");
const filterStatus = document.querySelector("#filterStatus");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const deliveryId = document.querySelector("#deliveryId").value;
    const customerName = document.querySelector("#customerName").value;
    const issueType = document.querySelector("#issueType").value;
    const priority = document.querySelector('input[name="priority"]:checked').value;

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${deliveryId}</td>
        <td>${customerName}</td>
        <td>${issueType}</td>
        <td>${priority}</td>
        <td class="status">Open</td>
        <td>
            <button class="resolve">Resolve</button>
            <button class="delete">Delete</button>
        </td>
    `;

    if (priority === "High") {
        row.classList.add("high-priority");
    }

    tableBody.appendChild(row);
    form.reset();
});

tableBody.addEventListener("click", function (e) {
    const row = e.target.closest("tr");

    if (e.target.classList.contains("resolve")) {
        row.querySelector(".status").textContent = "Resolved";
        row.classList.add("resolved");
        e.target.disabled = true;
    }

    if (e.target.classList.contains("delete")) {
        if (confirm("Are you sure you want to delete this issue?")) {
            row.remove();
        }
    }
});

function applyFilters() {
    const rows = tableBody.querySelectorAll("tr");

    rows.forEach(row => {
        const issue = row.children[2].textContent;
        const status = row.querySelector(".status").textContent;

        let show = true;

        if (filterIssue.value !== "All" && issue !== filterIssue.value) {
            show = false;
        }

        if (filterStatus.value !== "All" && status !== filterStatus.value) {
            show = false;
        }

        row.style.display = show ? "" : "none";
    });
}

filterIssue.addEventListener("change", applyFilters);
filterStatus.addEventListener("change", applyFilters);