window.addEventListener("load", function(){

const loader = document.getElementById("loader");

loader.style.opacity = "0";

setTimeout(function(){
loader.style.display = "none";
},500);

});

const about = document.querySelector(".about-anim");

window.addEventListener("scroll", function(){

const trigger = window.innerHeight * 0.8;

const aboutTop = about.getBoundingClientRect().top;

if(aboutTop < trigger){
about.classList.add("show");
}

});