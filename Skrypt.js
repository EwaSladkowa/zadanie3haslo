button = document.getElementById("sprawdz");
button.addEventListener("click", () => {
    var password = document.getElementById("password").value;
    let abc = /[a-z]/.test(password);
    let ABC = /[A-Z]/.test(password);
    let cyfry = /\d/.test(password);
    let special = /[^A-Za-z0-9]/.test(password);
    let len = password.length;
    p = document.getElementById("h");

    if (!password) {
      if (p) p.innerHTML = "WPISZ HASŁO!";
      return;
    }

    if (len >= 18 && special && cyfry && ABC && abc) {
      p.innerHTML = "BARDZO DOBRE";
      p.style.color = "green";
    } else if (len >= 10 || len <= 17 && cyfry && abc) {
      p.innerHTML = "DOBRE";
      p.style.color = "yellowgreen";
    } else if (len >= 5 || len <= 9 && abc) {
      p.innerHTML = "ŚREDNIE";
      p.style.color = "blue";
    } else {
      p.innerHTML = "SŁABE";
      p.style.color = "orange";
    }
});
