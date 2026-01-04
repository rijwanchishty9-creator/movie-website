const firebaseConfig = {
  apiKey: "AIzaSyAhgyuDvdPTXU5BCb_RpxzKUTxxreaZZIc",
  authDomain: "freestyle-movie.firebaseapp.com",
  projectId: "freestyle-movie"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

/* ===== ADD ===== */
function addMovie(){
  db.collection("movies").add({
    title:title.value,
    category:category.value,
    image:image.value,
    video:video.value
  });
}

/* ===== ADMIN LIST ===== */
const adminList=document.getElementById("adminList");
if(adminList){
  db.collection("movies").onSnapshot(s=>{
    adminList.innerHTML="";
    s.forEach(d=>{
      adminList.innerHTML+=`
        <div>
          ${d.data().title}
          <button onclick="del('${d.id}')">❌</button>
        </div>`;
    });
  });
}
function del(id){db.collection("movies").doc(id).delete()}

/* ===== USER ===== */
let allMovies=[];
const movieList=document.getElementById("movieList");

if(movieList){
db.collection("movies").onSnapshot(s=>{
  allMovies=[];
  s.forEach(d=>allMovies.push(d.data()));
  render(allMovies);
});
}

function render(list){
  movieList.innerHTML="";
  list.forEach(m=>{
    movieList.innerHTML+=`
    <div class="movie-card" onclick="play('${m.video}')">
      <img src="${m.image}">
      <p>${m.title}</p>
    </div>`;
  });
}

function searchMovies(){
  const t=search.value.toLowerCase();
  render(allMovies.filter(m=>m.title.toLowerCase().includes(t)));
}

function filter(c){
  render(c==="all"?allMovies:allMovies.filter(m=>m.category===c));
}

/* ===== PLAYER + RESUME ===== */
function play(url){
  yt.src=url+"?autoplay=1";
  player.style.display="flex";
}
function closePlayer(){
  yt.src="";
  player.style.display="none";
}