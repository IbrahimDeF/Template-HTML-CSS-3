// start progress
let services = document.querySelector(".services");
let spanProgress = document.querySelectorAll(".our-skills .data span");

function startProgress(ele) {
  let prog = ele.dataset.prog;
  let count = setInterval(() => {
    ele.style.width = prog;
  }, 2000 / prog);
}

window.addEventListener("scroll", function () {
  if (window.scrollY >= services.offsetTop) {
    spanProgress.forEach((span) => {
      startProgress(span);
    });
  }
});

// start count

let numStats = document.querySelectorAll(".stats .container .box span");
let sectionVideo = document.querySelector(".video");
let start = false;

function startCount(ele) {
  let goal = ele.dataset.goal;

  let count = setInterval(() => {
    ele.textContent++;
    if (ele.textContent === goal) {
      clearInterval(count);
    }
  }, 2000 / goal);
}

window.onscroll = function () {
  if (window.scrollY >= sectionVideo.offsetTop) {
    if (!start) {
      numStats.forEach((num) => {
        startCount(num);
      });
    }
    start = true;
  }
};

// start data

let eventData = new Date("SeP 31, 2030 23:59:59").getTime();

let countData = setInterval(() => {
  let nowData = new Date().getTime();

  let diffData = eventData - nowData;

  let days = Math.floor(diffData / (1000 * 60 * 60 * 24));
  let hours = Math.floor((diffData % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  let munites = Math.floor((diffData % (1000 * 60 * 60)) / (1000 * 60));
  let seconds = Math.floor((diffData % (1000 * 60)) / 1000);

  document.querySelector(".days").innerHTML = days < 10 ? `0${days}` : days;
  document.querySelector(".hours").innerHTML = hours < 10 ? `0${hours}` : hours;
  document.querySelector(".munites").innerHTML =
    munites < 10 ? `0${munites}` : munites;
  document.querySelector(".seconds").innerHTML =
    seconds < 10 ? `0${seconds}` : seconds;
}, 1000);
