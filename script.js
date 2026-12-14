const players = [
  {name:"qw1_sk0", image:"assets/qw1_sk0.jpg", number:"01"},
  {name:"dmaster20", image:"assets/dmaster20.jpg", number:"02"},
  {name:"vulovi", image:"assets/vulovi.jpg", number:"03"},
  {name:"!rayzon", image:"assets/!rayzon.jpg", number:"04"},
  {name:"Kdcssw", image:"assets/Kdcssw.jpg", number:"05"}
];
const modal = document.getElementById("playerModal");
const modalPhoto = document.getElementById("modalPhoto");
const modalName = document.getElementById("modalName");
const modalNumber = document.getElementById("modalNumber");
function openPlayer(index){
  const player = players[index];
  if(!player) return;
  modalPhoto.src = player.image;
  modalPhoto.alt = player.name;
  modalName.textContent = player.name;
  modalNumber.textContent = player.number;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden","false");
  document.body.classList.add("modal-open");
}
function closePlayer(){
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden","true");
  document.body.classList.remove("modal-open");
}
document.querySelectorAll(".player-card").forEach(card => {
  card.addEventListener("click", () => openPlayer(Number(card.dataset.player)));
});
document.querySelector(".modal-close").addEventListener("click", closePlayer);
document.querySelector(".modal-backdrop").addEventListener("click", closePlayer);
document.addEventListener("keydown", event => { if(event.key === "Escape") closePlayer(); });
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");
menuToggle.addEventListener("click", () => nav.classList.toggle("show"));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("show")));
const revealItems = document.querySelectorAll(".player-card,.section-head,.manifesto-inner,.final-call");
if("IntersectionObserver" in window){
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){ entry.target.classList.add("visible"); observer.unobserve(entry.target); }
    });
  }, {threshold:.12});
  revealItems.forEach(item => { item.classList.add("reveal"); observer.observe(item); });
}
