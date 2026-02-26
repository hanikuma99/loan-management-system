document.getElementById("registerForm")
.addEventListener("submit", async function(e) {
    e.preventDefault();

    const data = {
        name: name.value,
        email: email.value,
        password: password.value,
        role: role.value
    };

    await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data)
    });

    alert("User Registered Successfully");
});