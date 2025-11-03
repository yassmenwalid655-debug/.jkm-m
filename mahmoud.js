var form = document.getElementById("contactForm");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var message = document.getElementById("message").value.trim();

  if (name !== "" && email !== "" && message !== "") {
    alert("Thank you, " + name + "! Your message has been received.");
    form.reset();
  } else {
    alert("Please fill in all fields!");
  }
});



  