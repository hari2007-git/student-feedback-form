document.getElementById("feedbackForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let msg = document.getElementById("msg");

    msg.innerHTML = "Thank you, " + name + "! Your feedback has been submitted.";
    msg.style.color = "green";

    this.reset(); // Clear form
});
