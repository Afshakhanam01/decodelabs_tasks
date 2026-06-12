const user = JSON.parse(localStorage.getItem("user"));

if (!user) {
  window.location.href = "login.html";
}

// Show username
document.getElementById("userName").innerText =
  "Welcome, " + user.name;

// Load dashboard data
async function loadDashboard() {
  try {
    const res = await fetch("http://localhost:5000/api/dashboard");
    const data = await res.json();

    console.log("Dashboard data:", data);

    // Attendance
    document.getElementById("attendance").innerText =
      data.attendance;

    // Courses
    const coursesDiv = document.getElementById("courses");
    coursesDiv.innerHTML = "";

    data.courses.forEach(course => {
      coursesDiv.innerHTML += `
        <p>📚 ${course.name} - ${course.progress}%</p>
      `;
    });

    // Assignments
    const assignList = document.getElementById("assignments");
    assignList.innerHTML = "";

    data.assignments.forEach(task => {
      const li = document.createElement("li");
      li.innerText = "📝 " + task;
      assignList.appendChild(li);
    });

  } catch (err) {
    console.log("Error loading dashboard:", err);
  }
}

loadDashboard();

function logout() {
  localStorage.removeItem("user");
  window.location.href = "login.html";
}