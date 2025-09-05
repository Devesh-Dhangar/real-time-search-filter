let users = [
  { name: "Virat Kohli", pic: "images/download.jpg", bio: "Chasing dreams, not people 🏏🔥" },

  { name: "Shraddha Kapoor", pic: "images/shraddha_kapoor.jpg.jpg", bio: "Actor | Dancer | Dreamer ✨" },

  { name: "Priyanka Chopra Jonas", pic: "images/priyanka_chopra_jonas.jpg", bio: "Actor • Singer • Global icon 🌍" },

  { name: "Alia Bhatt", pic: "images/alia_bhatt.jpg", bio: "Actor | Sunshine soul ☀️" },

  { name: "Katrina Kaif", pic: "images/katrina_kaif.jpg", bio: "Actor | Grace & Glamour 💃" },

  { name: "Vicky Kaushal", pic: "images/vicky_kaushal.jpg", bio: "Actor | Soldier on screen 🎥" },

  { name: "Ranbir Kapoor", pic: "images/ranbir_kapoor.jpg", bio: "Actor | Rockstar 🎸" },

  { name: "Hrithik Roshan", pic: "images/hrithik_roshan.jpg", bio: "Actor | Greek God of Bollywood 💪" },

  { name: "Deepika Padukone", pic: "images/deepika_padukone.jpg", bio: "Actor | Mental health advocate 💜" },

  { name: "Neha Kakkar", pic: "images/neha_kakkar.jpg", bio: "Singer | Spreading smiles 🎶" },

  { name: "Thalapathy Vijay", pic: "images/thalapathy_vijay.jpg", bio: "Actor (Tamil) | Mass entertainer 🎬" },

  { name: "Allu Arjun", pic: "images/allu_arjun.jpg", bio: "Actor (Telugu) | Stylish Star 💫" },

  { name: "Shah Rukh Khan", pic: "images/shah_rukh_khan.jpg", bio: "Actor | King Khan 👑" },

  { name: "Akshay Kumar", pic: "images/akshay_kumar.jpg", bio: "Actor | Khiladi of Bollywood 🥋" },

  { name: "MS Dhoni", pic: "images/ms_dhoni.jpg", bio: "Cricketer | Captain Cool 🏏" },

];


function showUsers(arr) {
  const container = document.querySelector(".cards");
  container.innerHTML = ""; 

  if (arr.length === 0) {
    container.innerHTML = `<p class="no-users">No users found 😢</p>`;
    return;
  }
  

  arr.forEach(function (user) {

    const card = document.createElement("div");
    card.classList.add("card");

    const img = document.createElement("img");
    img.src = user.pic;
    img.classList.add("bg-img");

    const blurredLayer = document.createElement("div");
    blurredLayer.style.backgroundImage = `url(${user.pic})`;
    blurredLayer.classList.add("blurred-layer");

    const content = document.createElement("div");
    content.classList.add("content");

    const heading = document.createElement("h3");
    heading.textContent = user.name;

    const para = document.createElement("p");
    para.textContent = user.bio;

    content.appendChild(heading);
    content.appendChild(para);

    card.appendChild(img);
    card.appendChild(blurredLayer);
    card.appendChild(content);

    container.appendChild(card);
  });
}

showUsers(users);

let inp = document.querySelector(".inp");
inp.addEventListener("input", function () {
  let newUsers = users.filter((user) =>
    user.name.toLowerCase().includes(inp.value.toLowerCase())
  );
  showUsers(newUsers);
  

});
