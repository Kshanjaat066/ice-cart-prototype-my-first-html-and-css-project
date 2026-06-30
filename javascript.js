// Set the date we're counting down to. 
// You can change this to any future date.
const countDownDate = new Date("Jun 20, 2026 23:59:59").getTime();

// Update the countdown every 1 second (1000 milliseconds)
const timerInterval = setInterval(function() {

  // Get today's date and time
  const now = new Date().getTime();

  // Find the distance between now and the countdown date
  const distance = countDownDate - now;

  // Time calculations for days, hours, minutes, and seconds
  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  // Format numbers to always show two digits (e.g., "06" instead of "6")
  const formattedDays = days < 10 ? "0" + days : days;
  const formattedHours = hours < 10 ? "0" + hours : hours;
  const formattedMinutes = minutes < 10 ? "0" + minutes : minutes;
  const formattedSeconds = seconds < 10 ? "0" + seconds : seconds;

  // Output the result into the HTML elements using their IDs
  document.getElementById("days").innerText = formattedDays;
  document.getElementById("hours").innerText = formattedHours;
  document.getElementById("mins").innerText = formattedMinutes;
  document.getElementById("secs").innerText = formattedSeconds;

  // If the countdown is finished, stop the timer and display a message
  if (distance < 0) {
    clearInterval(timerInterval);
    document.querySelector(".countdown").innerHTML = "<h3 style='color: #1a2538;'>Offer Expired!</h3>";
  }
}, 1000);

