function showForm(form) {
  document.getElementById("signupForm").style.display = form === "signup" ? "block" : "none";
  document.getElementById("loginForm").style.display = form === "login" ? "block" : "none";
}

async function handleSignup(event) {
  event.preventDefault();
  const form = event.target;
  const password = form.password.value;
  const confirmPassword = form.confirmPassword.value;

  if (password !== confirmPassword) {
    alert("Passwords do not match.");
    return false;
  }

  const res = await fetch("/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(Object.fromEntries(new FormData(form))),
  });

  const data = await res.json();
  alert(data.message);
  if (data.success) showForm("login");
  return false;
}

async function handleLogin(event) {
  event.preventDefault();
  const form = event.target;

  const res = await fetch("/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(Object.fromEntries(new FormData(form))),
  });

  const data = await res.json();
  alert(data.message);
  if (data.success) {
    window.location.href = "/profile"; // or show profile dynamically
  }
  return false;
}
