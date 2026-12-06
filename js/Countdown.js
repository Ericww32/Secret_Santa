// Counts down to the next Christmas morning, and says Merry Christmas all day on the 25th.
function updateCountdown() {
  const el = document.getElementById("theFinalCountdown");
  const now = new Date();

  if (now.getMonth() === 11 && now.getDate() === 25) {
    el.innerHTML = "Merry Christmas! 🎄";
    return;
  }

  // Midnight on Dec 25 this year, or next year once this one has passed
  let christmas = new Date(now.getFullYear(), 11, 25);
  if (now > christmas) {
    christmas = new Date(now.getFullYear() + 1, 11, 25);
  }

  // Find the distance between now and the count down date
  const distance = christmas - now;
  // Time calculations for days, hours, minutes and seconds
  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  el.innerHTML = days + " Days " + hours + " Hours " + minutes + " Minutes " + seconds + " Seconds ";
}

// Show it right away, then update every second
updateCountdown();
setInterval(updateCountdown, 1000);
