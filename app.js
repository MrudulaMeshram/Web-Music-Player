
const songs = [
  {
    title: "Finding Her",
    artist: "Kushagra",
    src: "assets/Finding Her Kushagra 128 Kbps.mp3",
    img: "assets/cardimg7.jpeg",
  },
  {
    title: "Balam Pichkari",
    artist: "Pritam, Vishal Dadlani",
    src: "assets/Balam Pichkari Yeh Jawaani Hai Deewani 128 Kbps.mp3",
    img: "assets/cardimg8.jpeg",
  },
  {
    title: "Admirin' You",
    artist: "Karan Aujla",
    src: "assets/Admirin_You_1.mp3",
    img: "assets/cardimg9.jpeg",
  },
  {
    title: "Fell For You",
    artist: "Shubh",
    src: "assets/Fell_For_You.mp3",
    img: "assets/cardimg10.jpeg",
  },
  {
    title: "Tum Hi Ho",
    artist: "Arijit Singh",
    src: "assets/Tum Hi Ho (Aashiqui 2)-(Mr-Jat.in) - Copy.mp3",
    img: "assets/cardimg11.jpeg",
  }
                         
];


let currentSongIndex = 0;
let audio = new Audio(songs[currentSongIndex].src);


const playBtn = document.getElementById("playBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

const progressBar = document.getElementById("progressBar");
const volumeBar = document.getElementById("volumeBar");

const title = document.querySelector(".title");
const artist = document.querySelector(".singer");
const albumImg = document.querySelector(".album-img");

const cards = document.querySelectorAll(".card");


function loadSong(index) {
  const song = songs[index];

  audio.src = song.src;
  title.textContent = song.title;
  artist.textContent = song.artist;
  albumImg.src = song.img;
}


playBtn.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
    playBtn.src = "assets/pause-icon.png"; // add pause icon
  } else {
    audio.pause();
    playBtn.src = "assets/player_icon3.png";
  }
});


nextBtn.addEventListener("click", () => {
  currentSongIndex = (currentSongIndex + 1) % songs.length;
  loadSong(currentSongIndex);
  audio.play();
});


prevBtn.addEventListener("click", () => {
  currentSongIndex =
    (currentSongIndex - 1 + songs.length) % songs.length;
  loadSong(currentSongIndex);
  audio.play();
});


audio.addEventListener("timeupdate", () => {
  const progress = (audio.currentTime / audio.duration) * 100;
  progressBar.value = progress || 0;
});


progressBar.addEventListener("input", () => {
  audio.currentTime = (progressBar.value / 100) * audio.duration;
});


volumeBar.addEventListener("input", () => {
  audio.volume = volumeBar.value / 100;
});


audio.addEventListener("ended", () => {
  nextBtn.click();
});


cards.forEach((card, index) => {
  card.addEventListener("click", () => {
    currentSongIndex = index % songs.length;
    loadSong(currentSongIndex);
    audio.play();
  });
});


loadSong(currentSongIndex);

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();

  cards.forEach(card => {
    const title = card.querySelector(".card-title").textContent.toLowerCase();
    const artist = card.querySelector(".card-info").textContent.toLowerCase();

    if (title.includes(query) || artist.includes(query)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});