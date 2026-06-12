async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const btn = document.getElementById("loginBtn");
  const msg = document.getElementById("message");

  btn.innerText = "Checking...";
  btn.disabled = true;
  msg.innerText = "";

  try {
    const res = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password
      }),
    });

    const data = await res.json();

    btn.innerText = "Login";
    btn.disabled = false;

    if (data.success) {
      msg.style.color = "green";
      msg.innerText = "Login Successful";

      localStorage.setItem("user", JSON.stringify(data.user));

      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 1000);

    } else {
      msg.style.color = "red";
      msg.innerText = data.message;
    }

  } catch (error) {
    btn.innerText = "Login";
    btn.disabled = false;

    msg.style.color = "red";
    msg.innerText = "Server not responding";
  }
}