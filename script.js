async function handleLogin(event) {
  event.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  // show checking text
  document.getElementById("loginBtn").innerText = "Checking...";
  document.getElementById("loginBtn").disabled = true;

  try {
    const response = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await response.json();

    // ✅ STOP CHECKING (IMPORTANT FIX)
    document.getElementById("loginBtn").innerText = "Login";
    document.getElementById("loginBtn").disabled = false;

    if (data.success) {
      alert("Login Successful");

      // store user data
      localStorage.setItem("user", JSON.stringify(data.user));

      // redirect to dashboard
      window.location.href = "dashboard.html";
    } else {
      alert(data.message);
    }

  } catch (error) {
    // ❌ ALSO STOP CHECKING HERE
    document.getElementById("loginBtn").innerText = "Login";
    document.getElementById("loginBtn").disabled = false;

    alert("Server not responding");
  }
}