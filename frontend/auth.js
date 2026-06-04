const BASE_URL = "http://localhost:8080";

// REGISTER
function register() {
  fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      username: document.getElementById("username").value,
      email: document.getElementById("email").value,
      password: document.getElementById("password").value,
    }),
  })
    .then((res) => res.text())
    .then((data) => {
      alert(data);
      window.location.href = "index.html";
    });
}

// LOGIN
function login() {
  fetch("http://localhost:8080/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: document.getElementById("email").value,
      password: document.getElementById("password").value,
    }),
  })
    .then(async (res) => {
      if (!res.ok) {
        const err = await res.text();
        throw new Error(err);
      }

      return res.json();
    })
    .then((data) => {
      console.log("LOGIN RESPONSE:", data);

      // SAFE TOKEN HANDLING
      const token = data.token || data.jwt || data.accessToken;

      if (!token) {
        alert("Login failed: No token received from backend");
        return;
      }

      localStorage.setItem("token", token);

      alert("Login Success");
      window.location.href = "dashboard.html";
    })
    .catch((err) => {
      console.error(err);
      alert("Login failed: " + err.message);
    });
}
