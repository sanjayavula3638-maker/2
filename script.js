// Stars
for(let i=0;i<100;i++){
    let star=document.createElement('div');
    star.className='star';
    star.style.top=Math.random()*100+'vh';
    star.style.left=Math.random()*100+'vw';
    document.body.appendChild(star);
}

// Falling stars
setInterval(()=>{
    let star=document.createElement("div");
    star.className="falling-star";
    star.style.left=Math.random()*100+"vw";
    document.body.appendChild(star);
    setTimeout(()=>star.remove(),3000);
},200);

// Heart trail
document.addEventListener("mousemove",(e)=>{
    let heart=document.createElement("div");
    heart.innerHTML="💖";
    heart.className="trail";
    heart.style.left=e.clientX+"px";
    heart.style.top=e.clientY+"px";
    document.body.appendChild(heart);
    setTimeout(()=>heart.remove(),1000);
});

// Page switch
function showPage(id){
    document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

// Chat animation
function startApology(){
    let msgs=document.querySelectorAll('.msg');
    let i=0;
    function show(){
        if(i<msgs.length){
            msgs[i].style.display='block';
            i++;
            setTimeout(show,1000);
        } else {
            setTimeout(()=>showPage('apology'),1000);
        }
    }
    show();
}

// NO button
let noBtn=document.getElementById("noBtn");
let scale=1;

noBtn.addEventListener("mouseover",()=>{
    noBtn.style.top=Math.random()*80+"vh";
    noBtn.style.left=Math.random()*80+"vw";

    scale-=0.1;
    if(scale<0.3) scale=0.3;
    noBtn.style.transform="scale("+scale+")";
});

// YES popup
function showPopup(){
    document.getElementById("popup").style.display="block";

    for(let i=0;i<30;i++){
        setTimeout(()=>{
            let heart=document.createElement("div");
            heart.innerHTML="❤️";
            heart.className="heart";
            heart.style.left=Math.random()*100+"vw";
            document.body.appendChild(heart);
            setTimeout(()=>heart.remove(),4000);
        },i*100);
    }
}