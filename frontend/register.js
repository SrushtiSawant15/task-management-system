const API = "http://localhost:8080";

async function registerUser() {
  const username = document.getElementById("username").value;

  const email = document.getElementById("email").value;

  const password = document.getElementById("password").value;

  const response = await fetch(`${API}/auth/register`, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      username,
      email,
      password,
    }),
  });

  if (response.ok) {
    alert("Registration Successful");

    window.location.href = "login.html";
  } else {
    const text = await response.text();

    alert(text);
  }
}
