/* MENU */
let open=false;
const menu=document.getElementById("menu");

function toggleMenu(){
  open=!open;
  menu.style.left=open?"0":"-240px";
}
function go(id){
  document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  open=false;
  menu.style.left="-240px";
}

/* ROSTER AVEC PR */
const players=[
  {name:"Xoti",role:"Joueur",pr:18,socials:{tracker:"https://fortnitetracker.com/profile/all/NXT_NXoTi%20%E3%83%91",twitch:"https://www.twitch.tv/nxt_nxoti",youtube:"https://www.youtube.com/@NXT_NXoTi"}},
  {name:"TZQ",role:"Joueur",pr:22,socials:{tracker:"#",twitch:"#",youtube:"#"}},
  {name:"Max",role:"Joueur",pr:7,socials:{tracker:"https://fortnitetracker.com/profile/all/Maxsemi-pro62",youtube:"https://youtube.com/@mxm-maxence?si=wVGHz3q_NKKOSWIe",twitch:"#"}},
  {name:"Ezox",role:"Joueur",pr:5,socials:{tracker:"https://fortnitetracker.com/profile/kbm/Ezox%2027",twitch:"https://www.twitch.tv/ezoxfn",youtube:"https://youtube.com/@ezox-v7m?si=TSyXC2hBHfNQCAso"}},
  {name:"Teostra",role:"Joueur",pr:0,socials:{tracker:"https://fortnitetracker.com/profile/all/teostra246",twitch:"https://www.twitch.tv/teostra246",Youtube:"https://youtube.com/@teostra0801?si=QxX5Yr_oXq3MQnTJ"}},
  {name:"Brixzz",role:"Joueur",pr:3,socials:{tracker:"https://fortnitetracker.com/profile/all/BrixzzFN_",twitch:"https://www.twitch.tv/brixzzzfn",youtube:"#"}},
  {name:"Selim",role:"Joueur",pr:227,socials:{tracker:"https://fortnitetracker.com/profile/all/Xyhro_",youtube:"https://www.youtube.com/@Krz-75",twitch:"https://www.twitch.tv/sezixxxx_"}}
];

const container=document.getElementById("players");
players.forEach(p=>{
  const div=document.createElement("div");
  div.className="player";
  div.textContent=p.name;
  div.onclick=()=>openModal(p);
  container.appendChild(div);
});

/* MODAL */
const modal=document.getElementById("modal");
const info=document.getElementById("info");
const socials=document.getElementById("socials");

function openModal(p){
  info.innerHTML="";
  socials.innerHTML="";

  [`Nom: ${p.name}`,`Rôle: ${p.role}`,`PR: ${p.pr}`]
    .forEach(t=>{
      const d=document.createElement("div");
      d.textContent=t;
      info.appendChild(d);
    });

  ["YouTube","twitch","Tracker"].forEach(net=>{
    const b=document.createElement("button");
    b.textContent=net;
    b.onclick=()=>window.open(p.socials[net.toLowerCase()],"_blank");
    socials.appendChild(b);
  });

  modal.style.display="block";
}
function closeModal(){
  modal.style.display="none";
}

/* STARS */
const canvas=document.getElementById("stars");
const ctx=canvas.getContext("2d");

function resize(){
  canvas.width=innerWidth;
  canvas.height=innerHeight;
}
resize();
addEventListener("resize",resize);

const stars=[];
for(let i=0;i<400;i++){
  stars.push({
    x:Math.random()*canvas.width,
    y:Math.random()*canvas.height,
    r:Math.random()*2+1,
    s:Math.random()*0.6+0.2
  });
}

function animate(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  stars.forEach(st=>{
    ctx.fillStyle="#c084fc";
    ctx.beginPath();
    ctx.arc(st.x,st.y,st.r,0,Math.PI*2);
    ctx.fill();
    st.y+=st.s;
    if(st.y>canvas.height){
      st.y=-5;
      st.x=Math.random()*canvas.width;
    }
  });
  requestAnimationFrame(animate);
}
animate();
