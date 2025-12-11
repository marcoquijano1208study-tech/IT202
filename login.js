document.addEventListener("DOMContentLoaded", function () {
    const viewBtn = document.querySelector("button");
    const passwordField = document.querySelector('input[type="password"]');

    viewBtn.addEventListener("click", function (event) {
        event.preventDefault(); // prevents form submission

        if (passwordField.type === "password") {
            passwordField.type = "text";
            viewBtn.textContent = "Hide";
        } else {
            passwordField.type = "password";
            viewBtn.textContent = "View";
        }
    });
});
