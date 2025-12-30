let current = 0;
const screens = document.querySelectorAll('.screen');

function next() {
  screens[current].classList.remove('active');
  current++;
  if (current < screens.length) {
    screens[current].classList.add('active');
  }
}

// Name from URL
const params = new URLSearchParams(window.location.search);
const name = params.get("name") || "You";

document.getElementById("username").innerText =
  `Hey ${name}, see what I made for you 💫`;

document.getElementById("finalName").innerText =
  `Happy New Year ${name}! 🎉`;
