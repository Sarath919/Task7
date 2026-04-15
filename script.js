function validateForm() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let phone = document.getElementById("phone").value.trim();
    let error = document.getElementById("error");
    let gender = document.getElementsByName("gender");
    let agreeBox = document.getElementById("agreeBox");

    error.style.color = "red";

    if (name === "") {
        error.innerText = "Name should not be empty";
        return false;
    }

    for (let ch of name) {
        if (!((ch >= 'A' && ch <= 'Z') || (ch >= 'a' && ch <= 'z'))) {
            error.innerText = "Name must contain alphabets only";
            return false;
        }
    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        error.innerText = "Invalid email format";
        return false;
    }

    let passwordPattern = /^.{8,}$/;
    if (!passwordPattern.test(password)) {
        error.innerText = "Password must be at least 8 characters";
        return false;
    }

    if (password !== confirmPassword) {
        error.innerText = "Confirm password should match the above Password";
        return false;
    }

    if (phone.length !== 10) {
        error.innerText = "Phone number must be 10 digits";
        return false;
    }

    let selected = false;
    for (let g of gender) {
        if (g.checked) {
            selected = true;
        }
    }

    if (!selected) {
        error.innerText = "Please select gender";
        return false;
    }

    if (!agreeBox.checked) {
        error.innerText = "Agree to Terms & Conditions";
        return false;
    }

    error.style.color = "green";
    error.innerText = "Successfully submitted!";
    return false;
}
