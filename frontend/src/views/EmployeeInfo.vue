<script setup>
import { ref, computed, onMounted } from "vue";
import { useEmployeeStore } from "@/store/index.js"; // make sure this path exists

/* =====================
   Pinia store
===================== */
const employeeStore = useEmployeeStore();

/* =====================
   Search
===================== */
const searchQuery = ref("");
const searchBy = ref("id");

/* =====================
   New employee (local only)
===================== */
const newEmployee = ref({
  employeeId: "",
  name: "",
  position: "",
  department: "",
  salary: "",
  employmentHistory: "",
  contact: "",
});

/* =====================
   Fetch employees from store
===================== */
onMounted(async () => {
  await employeeStore.fetchEmployees();
});

/* =====================
   Filter employees
===================== */
const filteredEmployees = computed(() => {
  if (!searchQuery.value) return employeeStore.employees;

  const query = searchQuery.value.toLowerCase();

  return employeeStore.employees.filter(emp => {
    if (searchBy.value === "id") return emp.employeeId?.toString().includes(query);
    if (searchBy.value === "name") return (emp.name || "").toLowerCase().includes(query);
    if (searchBy.value === "department") return (emp.department || "").toLowerCase().includes(query);
    return false;
  });
});

/* =====================
   Add employee (local only)
===================== */
const addEmployee = () => {
  if (!newEmployee.value.employeeId || !newEmployee.value.name) return;
  employeeStore.employees.push({ ...newEmployee.value });

  newEmployee.value = {
    employeeId: "",
    name: "",
    position: "",
    department: "",
    salary: "",
    employmentHistory: "",
    contact: "",
  };
};

/* =====================
   Delete employee (local only)
===================== */
const deleteEmployee = (id) => {
  employeeStore.employees = employeeStore.employees.filter(emp => emp.employeeId !== id);
};
</script>

<template>
  <div class="container">
    <h1>Employee Information</h1>

    <!-- Add Employee -->
    <div class="add-employee">
      <input v-model="newEmployee.employeeId" placeholder="ID" />
      <input v-model="newEmployee.name" placeholder="Name" />
      <input v-model="newEmployee.position" placeholder="Position" />
      <input v-model="newEmployee.department" placeholder="Department" />
      <input v-model="newEmployee.salary" placeholder="Salary" />
      <input v-model="newEmployee.employmentHistory" placeholder="History" />
      <input v-model="newEmployee.contact" placeholder="Contact" />
      <button @click="addEmployee">Add Employee</button>
    </div>

    <!-- Search -->
    <div class="search-bar">
      <input
        type="text"
        v-model="searchQuery"
        placeholder="Search employees..."
      />
      <select v-model="searchBy">
        <option value="id">ID</option>
        <option value="name">Name</option>
        <option value="department">Department</option>
      </select>
      <button @click="searchQuery = ''">Clear</button>
    </div>

    <!-- Desktop table -->
    <div class="table_container desktop-table">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Position</th>
            <th>Department</th>
            <th>Salary</th>
            <th>History</th>
            <th>Contact</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="emp in filteredEmployees" :key="emp.employeeId">
            <td>{{ emp.employeeId }}</td>
            <td>{{ emp.name }}</td>
            <td>{{ emp.position }}</td>
            <td>{{ emp.department }}</td>
            <td>R{{ emp.salary }}</td>
            <td>{{ emp.employmentHistory }}</td>
            <td>{{ emp.contact }}</td>
            <td>
              <button
                class="delete-btn"
                @click="deleteEmployee(emp.employeeId)"
              >
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Mobile cards -->
    <div class="mobile-cards">
      <div class="card" v-for="emp in filteredEmployees" :key="emp.employeeId">
        <p><strong>ID:</strong> {{ emp.employeeId }}</p>
        <p><strong>Name:</strong> {{ emp.name }}</p>
        <p><strong>Position:</strong> {{ emp.position }}</p>
        <p><strong>Department:</strong> {{ emp.department }}</p>
        <p><strong>Salary:</strong> R{{ emp.salary }}</p>
        <p><strong>History:</strong> {{ emp.employmentHistory }}</p>
        <p><strong>Contact:</strong> {{ emp.contact }}</p>
        <button
          class="delete-btn"
          @click="deleteEmployee(emp.employeeId)"
        >
          Delete
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.container {
  padding: 20px;
  display: grid;
  gap: 20px;
  font-family: 'IBM Plex Sans', 'Inter', 'Roboto', sans-serif;
}

/* Add employee */
.add-employee {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 10px;
}

.add-employee input {
  padding: 8px;
  border-radius: 5px;
  border: 1px solid #586ED0;
}

.add-employee button {
  background-color: #586ED0;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

.add-employee button:hover {
  background-color: #4a5fc4;
}

/* Search bar */
.search-bar {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.search-bar input,
.search-bar select,
.search-bar button {
  padding: 8px;
  border-radius: 5px;
  border: 1px solid #586ED0;
}

.search-bar button {
  background-color: #586ED0;
  color: white;
  cursor: pointer;
}

/* Table */
.table_container {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  min-width: 700px;
}

th, td {
  padding: 12px;
  border-bottom: 1px solid #e2e8f0;
}

th {
  background-color: #586ED0;
  color: white;
}

/* Mobile cards */
.mobile-cards {
  display: none;
  gap: 15px;
}

.card {
  background: white;
  padding: 15px;
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
}

/* Delete button */
.delete-btn {
  background-color: #e63946;
  color: white;
  border: none;
  padding: 6px 10px;
  border-radius: 5px;
  cursor: pointer;
}

.delete-btn:hover {
  background-color: #c53030;
}

/* Responsive */
@media (max-width: 768px) {
  .desktop-table {
    display: none;
  }

  .mobile-cards {
    display: grid;
  }
}
</style>
