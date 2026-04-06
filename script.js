let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
let role = "viewer"; // default

document.getElementById("role").addEventListener("change", (e) => {
  role = e.target.value;
  renderUI();
});

function addTransaction() {
  if (role !== "admin") {
    alert("Only admin can add transactions");
    return;
  }

  const category = document.getElementById("category").value;
  const amount = document.getElementById("amount").value;

  if (!category || !amount) return;

  transactions.push({
    category,
    amount: Number(amount),
    date: new Date().toLocaleDateString(),
    createdBy: "admin"   // KEY FIELD
  });

  saveAndRender();
}

function deleteTransaction(index) {
  if (role !== "admin") return;

  transactions.splice(index, 1);
  saveAndRender();
}

function saveAndRender() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
  renderUI();
}

function renderUI() {

  const addSection = document.getElementById("addSection");
  const tableBody = document.getElementById("tableBody");
  const emptyMsg = document.getElementById("emptyMsg");
  const actionHeader = document.getElementById("actionHeader");

  // Show Add Section only for Admin
  addSection.style.display = role === "admin" ? "block" : "none";

  // Show Action column only for Admin
  actionHeader.style.display = role === "admin" ? "table-cell" : "none";

  tableBody.innerHTML = "";

  //  FILTER DATA BASED ON ROLE
  let visibleTransactions =
    role === "admin"
      ? transactions                     // admin sees all
      : transactions.filter(t => t.createdBy === "admin"); // viewer sees only admin data

  // Empty state
  if (visibleTransactions.length === 0) {
    emptyMsg.style.display = "block";
  } else {
    emptyMsg.style.display = "none";
  }

  // Render rows
  visibleTransactions.forEach((t, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${t.category}</td>
      <td>₹${t.amount}</td>
      <td>${t.date}</td>
      ${
        role === "admin"
          ? `<td><button onclick="deleteTransaction(${index})">Delete</button></td>`
          : `<td style="display:none;"></td>`
      }
    `;

    tableBody.appendChild(row);
  });

  // Insights
  document.getElementById("topCategory").innerText =
    "Top Category: " + getTopCategory(visibleTransactions);
}

function getTopCategory(data) {
  if (data.length === 0) return "No data";

  let map = {};

  data.forEach(t => {
    map[t.category] = (map[t.category] || 0) + t.amount;
  });

  let top = Object.entries(map).sort((a, b) => b[1] - a[1])[0];

  return `${top[0]} (₹${top[1]})`;
}

renderUI();
