// pee
var showNav = document.getElementById("show-nav");
var nav = document.getElementById("nav");

if (showNav && nav) {
  nav.style.display = "none";

  showNav.onclick = function () {
    nav.style.display = "";
    showNav.style.display = "none";
    return false;
  };
}