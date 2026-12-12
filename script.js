// script.js · comportamentul magazinului OltrniaRetro
 
// 1. Găsim în pagină butonul și meniul, după id
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
 
// 2. La click pe buton, meniul se deschide sau se închide
menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("open");
     
  // Schimbăm iconița: ✕ când meniul e deschis, ☰ când e închis
  if (navLinks.classList.contains("open")) {
    menuBtn.textContent = "✕";
  } else {
    menuBtn.textContent = "☰";
  }
});
 
// 3. Când apeși pe un link din meniu, meniul se închide
const links = navLinks.querySelectorAll("a");
links.forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
    menuBtn.textContent = "☰";
  });
});
