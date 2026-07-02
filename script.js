const btn = document.getElementById('btn');

btn.addEventListener("mouseover",() =>{
    const x=Math.random()*(window.innerWidth-100);
    const y=Math.random()*(window.innerHeight-50);
    btn.style.left= x+"px";
    btn.style.top= y+"px";
});

btn.addEventListener("click",()=>{
    alert("You clicked me!");
});