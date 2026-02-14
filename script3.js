var heart = document.querySelector('.heart'),
    reload = document.querySelector('.reload'),
    hearts = document.querySelector('.hearts'),
    allHearts = document.querySelectorAll('.hearts div'),
    heartAnime = document.querySelector('.heart.anime');

heart.addEventListener('click', animation);
reload.addEventListener('click', refresh);

function animation() {
   heart.classList.add("active");
   reload.style.opacity = "1";
   reload.style.cursor = "pointer";
   reload.style.pointerEvents = "auto";
   heartAnime.style.opacity = "0";

   allHearts.forEach(function(element) {
      element.classList.add("active");
   });
}

function refresh() {
  heart.classList.remove("active");
  reload.style.opacity = "0";
  reload.style.pointerEvents = "none";
  heartAnime.style.opacity = "1";

  allHearts.forEach(function(element) {
      element.classList.remove("active");
  });
}
