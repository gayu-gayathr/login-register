function register() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  if (user === "" || pass === "") {
    showMessage("Please fill all fields ❌", "red");
    return;
  }

  localStorage.setItem(user, pass);
  showMessage("Registered successfully ✅", "green");
}

function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  let storedPass = localStorage.getItem(user);

  if (storedPass === pass) {
    showMessage("Login successful 🎉", "green");
  } else {
    showMessage("Invalid username or password ❌", "red");
  }
}

function showMessage(msg, color) {
  let message = document.getElementById("message");
  message.innerText = msg;
  message.style.color = color;
}
