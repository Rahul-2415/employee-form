let employees = [];
let idCounter = 1;

const nameInput = document.getElementById("name");
const professionInput = document.getElementById("profession");
const ageInput = document.getElementById("age");
const error = document.getElementById("error");
const success = document.getElementById("success");
const employeesDiv = document.getElementById("employees");
const count = document.getElementById("count");

function addEmployee() {
  const name = nameInput.value.trim();
  const profession = professionInput.value.trim();
  const age = ageInput.value.trim();

  if (name === "" || profession === "" || age === "") {
    error.innerText =
      "Error : Please Make sure all the fields are filled before adding in an employee !";
    error.style.color = "red";
    success.innerText = "";
    return;
  }

  const employee = {
    id: idCounter++,
    name,
    profession,
    age
  };

  employees.push(employee);

  success.innerText = "Success : Employee Added!";
  success.style.color = "green";
  error.innerText = "";

  nameInput.value = "";
  professionInput.value = "";
  ageInput.value = "";

  renderEmployees();
}

function renderEmployees() {
  employeesDiv.innerHTML = "";

  employees.forEach(emp => {
    const div = document.createElement("div");
    div.className = "employee";

    div.innerHTML = `
      <span>${emp.id}</span>
      <span>Name : ${emp.name}</span>
      <span>Profession : ${emp.profession}</span>
      <span>Age : ${emp.age}</span>
      <button onclick="deleteEmployee(${emp.id})">Delete User</button>
    `;

    employeesDiv.appendChild(div);
  });

  count.innerText = `You have ${employees.length} Employees.`;
}

function deleteEmployee(id) {
  employees = employees.filter(emp => emp.id !== id);
  renderEmployees();
}
