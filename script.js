// script.js
document.addEventListener("DOMContentLoaded", () => {
    AOS.init();
  
    const form = document.querySelector("form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        alert("Form submitted successfully!");
      });
    }
  
    const toggleDark = document.getElementById("darkToggle");
    if (toggleDark) {
      toggleDark.addEventListener("click", () => {
        document.body.classList.toggle("dark");
      });
    }
  });
  
  function showPopup() {
    document.getElementById('popup').style.display = 'block';
  }
  
  function closePopup() {
    document.getElementById('popup').style.display = 'none';
  }
  
  