const BASE_URL = "http://localhost:8080";

async function login() {
  const email = document.getElementById("email").value;

  const password = document.getElementById("password").value;

  const response = await fetch(`${BASE_URL}/auth/login`, {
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

  if (response.ok) {
    localStorage.setItem("token", data.token);

    window.location.href = "dashboard.html";
  } else {
    alert(data.message);
  }
}
