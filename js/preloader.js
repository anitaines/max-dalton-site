const turnOffPreloader = () => {
  const preloader = document.querySelector(".pre-loader");
  preloader.style.display = "none";

  const container = document.querySelector(".container");
  container.style.display = "block";
}

window.addEventListener('load', () => {
  let vh = window.innerHeight * 0.01;
  document.documentElement.style.setProperty('--vh', `${vh}px`);

  turnOffPreloader();
});
