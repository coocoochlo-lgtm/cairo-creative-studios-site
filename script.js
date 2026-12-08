document.getElementById("year").textContent = new Date().getFullYear();

const addProject = document.querySelector(".add-project");

addProject.addEventListener("click", () => {
  addProject.querySelector("strong").textContent = "Portfolio slot ready";
});
