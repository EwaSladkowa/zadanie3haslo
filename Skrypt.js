button = document.getElementById("sprawdz");
button.addEventListener("click", sprawdz());
function sprawdz() {
  password = document.getElementById("password");
  let abc = /[a-z]/.test(password);
  let ABC = /[A-Z]/.test(password);
  let cyfry = /[\d]/.test(password);
  let special = /[^A-Za-z0-9]/.test(password);
  p = document.getElementById("p");

  if (!password) {
    innerHTML = "WPISZ HASŁO!";
    return;
  }

  if (special && cyfry && ABC && abc && password.length >= 18) {
    p.innerHTML = "BARDZO DOBRE";
  } else if ((cyfry && abc && password.length >= 10) || password.length <= 17) {
    p.innerHTML = "DOBRE";
  } else if ((abc && password.length >= 5) || password.length <= 9) {
    p.innerHTML = "ŚREDNIE";
  } else {
    p.innerHTML = "SŁABE";
  }
}
