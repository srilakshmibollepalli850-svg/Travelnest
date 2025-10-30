document.getElementById("contact-form").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Thank you for contacting TravelNest! We'll get back to you soon.");
  this.reset();
});
