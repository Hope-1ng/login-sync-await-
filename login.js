function validation() {
  
  let email = document.getElementById("email");
  let password = document.getElementById("pword");
  check(email, password, mainLOad);

  if (check(email, password, mainLOad)) {
    return true;
  } else {
    alert("login failed");
    return false;
    
  }
}

function mainLOad() {
  alert("login sucessful");

}

function check(email, password, Call) {
  if (email.value === "admin" && password.value === "12345") {
    Call();
    return true;
  } else {
    return false;
  }
}
