const API_URL = "http://localhost:5873/owner/home";
const form = document.getElementById("loginForm");
const submitBtn = document.getElementById("submitBtn");
const statusBox = document.getElementById("statusBox");

function showMessage(type, text, errors = []) {
  statusBox.className = `message ${type}`;
  statusBox.textContent = text;

  if (errors.length > 0) {
    const list = document.createElement("ul");
    errors.forEach((err) => {
      const item = document.createElement("li");
      item.textContent = `${err.field}: ${err.message}`;
      list.appendChild(item);
    });
    statusBox.appendChild(list);
  }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  submitBtn.disabled = true;
  submitBtn.textContent = "Signing in...";
  statusBox.className = "message";

  const user = document.getElementById("user").value;
  const password = document.getElementById("password").value;

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user, password }),
    });

    const contentType = res.headers.get("content-type") || "";

    if (res.ok) {
      const text = await res.text();
      showMessage("success", text || "Authenticated successfully.");
    } else if (contentType.includes("json")) {
      // Handles RFC 9457 application/problem+json errors from ownerAuth
      const problem = await res.json();
      showMessage(
        "error",
        problem.detail || problem.title || "Authentication failed.",
        Array.isArray(problem.errors) ? problem.errors : []
      );
    } else {
      showMessage("error", `Request failed with status ${res.status}.`);
    }
  } catch (err) {
    showMessage("error", "Could not connect to the server. Is it running?");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Sign In";
  }
});