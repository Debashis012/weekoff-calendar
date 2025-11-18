const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const tableBody = document.getElementById("tableBody");

days.forEach(day => {
  const row = document.createElement("tr");

  row.innerHTML = `
    <td class="p-2 border font-medium">${day}</td>

    <td class="border p-2">
      <input type="checkbox" class="all-check">
      <select class="work-type hidden ml-2 border rounded p-1">
        <option>Full Day</option>
        <option>1st Half</option>
        <option>2nd Half</option>
      </select>
    </td>

    ${Array(5).fill(0).map(() => `
      <td class="border p-2">
        <input type="checkbox" class="sub-check">
        <select class="work-type hidden ml-2 border rounded p-1">
          <option>Full Day</option>
          <option>1st Half</option>
          <option>2nd Half</option>
        </select>
      </td>
    `).join("")}
  `;

  tableBody.appendChild(row);
});


const toggle = document.getElementById("halfDayToggle");

toggle.addEventListener("change", () => {
  document.querySelectorAll(".work-type").forEach(select => {
    if (toggle.checked) {
      select.classList.remove("hidden");
    } else {
      select.classList.add("hidden");
    }
  });
});


// === NEW CODE FOR "ALL" LOGIC ===
document.querySelectorAll(".all-check").forEach((allCheckbox, rowIndex) => {
  allCheckbox.addEventListener("change", () => {

    const row = tableBody.children[rowIndex];
    const subCheckboxes = row.querySelectorAll(".sub-check");

    subCheckboxes.forEach(cb => {
      cb.checked = allCheckbox.checked;
    });
  });
});
