function openNav() {
  document.getElementById("mySidebar").style.width = "250px";
  document.getElementById("mySidebar").classList.add("open");
  document.getElementById("main").style.marginLeft = "250px";
  document.getElementById("openBtn").classList.add("hidden");
}

function closeNav() {
  document.getElementById("mySidebar").style.width = "0";
  document.getElementById("mySidebar").classList.remove("open");
  document.getElementById("main").style.marginLeft= "0";
  document.getElementById("openBtn").classList.remove("hidden");
}