const API = "http://localhost:5000";

async function register() {
  const name = document.getElementById("r_name").value;
  const email = document.getElementById("r_email").value;
  const password = document.getElementById("r_password").value;
  const role = document.getElementById("r_role").value;

  await fetch(API + "/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password, role })
  });

  document.getElementById("msg").innerText = "Registered!";
}

async function login() {
  const email = document.getElementById("l_email").value;
  const password = document.getElementById("l_password").value;

  const res = await fetch(API + "/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  if (data.token) {
    localStorage.setItem("token", data.token);
    window.location.href = data.role === "admin" ? "admin.html" : "user.html";
  } else {
    document.getElementById("msg").innerText = data;
  }
}