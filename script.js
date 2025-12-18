const aboutBtn = document.getElementById("aboutBtn");
const aboutContent = document.getElementById("aboutContent");

aboutBtn.addEventListener("click", () => {
  aboutContent.classList.toggle("hidden");
  
  if (aboutContent.classList.contains("hidden")) {
    aboutBtn.textContent = "About Henri Matisse";
  } else {
    aboutBtn.textContent = "Hide About Section";
  }
});