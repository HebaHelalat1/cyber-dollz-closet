const glamBtn = document.getElementById("glamBtn");
const recommendBtn = document.getElementById("recommendBtn");
const styleChoice = document.getElementById("styleChoice");
const userName = document.getElementById("userName");
const resultBox = document.getElementById("resultBox");
const trendList = document.getElementById("trendList");

const trends = [
  "Baby tees with rhinestones",
  "Low-rise jeans and mini skirts",
  "Chunky platform shoes",
  "Tinted sunglasses",
  "Metallic bags and glossy accessories",
  "Velour tracksuits"
];

if (trendList) {
  for (let i = 0; i < trends.length; i++) {
    const listItem = document.createElement("li");
    listItem.textContent = trends[i];
    trendList.appendChild(listItem);
  }
}

function showWelcomeMessage() {
  alert("Welcome to your Y2K fashion era ✨");
}

function recommendOutfit() {
  const selectedStyle = styleChoice.value;
  const name = userName.value.trim();

  if (name === "" || selectedStyle === "") {
    resultBox.innerHTML = "Please enter your name and choose a fashion vibe first.";
    return;
  }

  let recommendation = "";

  if (selectedStyle === "pink") {
    recommendation = name + ", your Y2K look is Pink Glam. Try a baby tee, mini skirt, glossy lip gloss, and a sparkly shoulder bag.";
  } else if (selectedStyle === "denim") {
    recommendation = name + ", your Y2K look is Denim Popstar. Go for low-rise jeans, a denim jacket, hoop earrings, and tinted sunglasses.";
  } else if (selectedStyle === "edgy") {
    recommendation = name + ", your Y2K look is Mall Goth. Try dark layers, chunky boots, silver accessories, and dramatic eyeliner.";
  } else if (selectedStyle === "sporty") {
    recommendation = name + ", your Y2K look is Sporty It-Girl. Wear a tracksuit, platform sneakers, a mini bag, and fun sunglasses.";
  } else {
    recommendation = name + ", you have a unique Y2K style all your own.";
  }

  resultBox.innerHTML = recommendation;
}

if (glamBtn) {
  glamBtn.addEventListener("click", showWelcomeMessage);
}

if (recommendBtn) {
  recommendBtn.addEventListener("click", recommendOutfit);
}