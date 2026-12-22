// CREATE AN ARRAY OF EMPLOYEES
let employees = ["Sally", "Sam", "Skelly", "Simon", "Sonia"];

// CHECK TO SEE IF STORAGE OBJECT EXISTS WHEN THE PAGE LOADS
localStorage.getItem("employees")
  ? (employees = JSON.parse(localStorage.getItem("employees")))
  : (employees = ["Sally", "Sam", "Skelly", "Simon", "Sonia"]);
// IF DOES, RETURN STORAGE OBJECT INTO ARRAY INSTEAD OF POPULATED ARRAY
if (localStorage.getItem("employees")) {
  employees = JSON.parse(localStorage.getItem("employees"));
}
// GET DOM ELEMENTS
const empTable = document.getElementById("empTable");
const form = document.getElementById("addForm");

// BUILD THE EMPLOYEES TABLE WHEN THE PAGE LOADS
buildGrid();
// ADD EMPLOYEE
form.addEventListener("submit", (e) => {
  // PREVENT FORM SUBMISSION
  e.preventDefault();
  // GET THE VALUES FROM THE TEXT BOXES
  empid = document.getElementById("id").value;
  empName = document.getElementById("name").value;
  empExt = document.getElementById("extension").value;
  empEmail = document.getElementById("email").value;
  empDept = document.getElementById("department").value;

  // ADD THE NEW EMPLOYEE TO A NEW ARRAY OBJECT
  let newEmployee = {
    id: empid,
    name: empName,
    extension: empExt,
    email: empEmail,
    department: empDept,
  };
  // PUSH THE NEW ARRAY TO THE *EXISTING* EMPLOYEES ARRAY
  employees.push(newEmployee);
  // BUILD THE GRID
  buildGrid();
  // RESET THE FORM
  form.reset();
  // SET FOCUS BACK TO THE ID TEXT BOX
  document.getElementById("id").focus();
});

// DELETE EMPLOYEE
empTable.addEventListener("click", (e) => {
  // CONFIRM THE DELETE
  if (confirm("Are you sure you want to delete this employee?")) {
    // GET THE SELECTED ROWINDEX FOR THE TR (PARENTNODE.PARENTNODE)
    const rowIndex = e.target.parentNode.parentNode.rowIndex;
    // REMOVE EMPLOYEE FROM ARRAY
    employees.splice(rowIndex - 1, 1);
    // BUILD THE GRID
    buildGrid();
  }
  // GET THE SELECTED ROWINDEX FOR THE TR (PARENTNODE.PARENTNODE)
  let rowIndex = e.target.parentNode.parentNode.rowIndex;
  // REMOVE EMPLOYEE FROM ARRAY
  employees.splice(rowIndex - 1, 1);
  // BUILD THE GRID
  buildGrid();
});

// BUILD THE EMPLOYEES GRID
function buildGrid() {
  // REMOVE THE EXISTING SET OF ROWS BY REMOVING THE ENTIRE TBODY SECTION
  removeTBody();
  // REBUILD THE TBODY FROM SCRATCH
  let tbody = document.createElement("tbody");
  // LOOP THROUGH THE ARRAY OF EMPLOYEES
  for (let i = 0; i < employees.length; i++) {
    // REBUILDING THE ROW STRUCTURE
    let row = tbody.insertRow();
    let cell1 = row.insertCell();
    let cell2 = row.insertCell();
    let cell3 = row.insertCell();
    let cell4 = row.insertCell();
    let cell5 = row.insertCell();
    let cell6 = row.insertCell();
    // POPULATE THE CELLS WITH DATA
    cell1.innerHTML = employees[i].id;
    cell2.innerHTML = employees[i].name;
    cell3.innerHTML = employees[i].extension;
    cell4.innerHTML = employees[i].email;
    cell5.innerHTML = employees[i].department;
    cell6.innerHTML =
      '<button type="button" class="btn btn-danger btn-sm">X</button>';
  }
  // REBUILDING THE ROW STRUCTURE
  let row = tbody.insertRow();
  // BIND THE TBODY TO THE EMPLOYEE TABLE
  empTable.appendChild(tbody);
  // UPDATE EMPLOYEE COUNT
  document.getElementById("empCount").value = employees.length;
  // STORE THE ARRAY IN STORAGE
  localStorage.setItem("employees", JSON.stringify(employees));
  s;
}
