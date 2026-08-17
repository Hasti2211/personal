console.log("Assalam");

function showSidebar() {
  const sidebar = document.querySelectorAll(".sidebar");
  sidebar.style.display = "flex";
}

function hideSidebar() {
  const sidebar = document.querySelector(".sidebar");
  sidebar.style.display = "none";
}
