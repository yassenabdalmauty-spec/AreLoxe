const loginBtn = document.getElementById("Login");
const adminPassword = "12345678910";

loginBtn.onclick = function () {
    const password = document.getElementById("pass").value;
    const error = document.getElementById("error");
      const remember = document.getElementById("remember").checked;


    if (password === adminPassword) {
        window.location.href = "../admin/Dashboard.html";
        return;
    }

    if (password.length < 8) {
        error.textContent = "Password must be at least 8 characters";
        return;
    }
    
        if (remember) {
            localStorage.setItem("isLoggedIn", "true");
        } else {
            sessionStorage.setItem("isLoggedIn", "true");
        }


    window.location.href = "../home/home.html";
};
