const bookingForm = document.querySelector("#booking-form");

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  window.alert("Thank you! Your booking enquiry has been received.");
  bookingForm.reset();
});
