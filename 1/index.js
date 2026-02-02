const form = document.getElementById("registerForm");
const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const container = document.getElementById("container");

// func custom alert
function customAlert(isSuccess, message) {
  container.innerHTML = "";
  const alertCustom = document.createElement("p");
  alertCustom.textContent = message;

  if (isSuccess === false) {
    alertCustom.style.color = "red";
  } else {
    alertCustom.style.color = "green";
  }

  container.append(alertCustom);
}

// validate email
function validateEmail(email) {
  // Regex untuk validasi email
  const re =
    /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return re.test(String(email).toLowerCase());
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (
    fullName.value === "" ||
    email.value === "" ||
    password.value === "" ||
    confirmPassword.value === ""
  ) {
    return customAlert(false, "tidak boleh kosong");
  }

  if (validateEmail(email.value) === false) {
    return customAlert(false, "format harus email");
  }

  if (password.value.length < 8) {
    return customAlert(false, "password minimal 8 karakter");
  }

  if (password.value !== confirmPassword.value) {
    return customAlert(false, "password tidak sama");
  }

  return customAlert(true, "Pendaftaran Berhasil");
});
