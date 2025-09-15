let items = document.querySelectorAll(".items");
let playbtn = document.getElementById("play");
let stopbtn = document.getElementById("stop");

let count = 0;
let terminate;

function ranClrGen() {
  let ranClr = Math.floor(Math.random() * 256);
  return ranClr;
}

function playgame() {
  if (count < items.length) {
    items[
      count
    ].style.background = `linear-gradient(to bottom right,rgb(${ranClrGen()}, ${ranClrGen()}, ${ranClrGen()}),rgb(${ranClrGen()}, ${ranClrGen()}, ${ranClrGen()}))`;
    count++;
  }
}

playbtn.addEventListener("click", () => {
  terminate = setInterval(playgame, 100);
});

stopbtn.addEventListener("click", () => {
  clearInterval(terminate);
});

reset.addEventListener("click", () => {
  count = 0;
  clearInterval(terminate);
  items.forEach((res) => {
    res.style.background = "";
  });
});
