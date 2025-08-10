// let landingPage = document.querySelector(".home");

// let imageArray = ["home1.jpg" , "home2.jpg" , "home3.jpg"];

// landingPage.style.backgroundImage = 'url("img/home1.jpg)';


// let randomNumber = Math.floor(Math.random() * imageArray.length );


// let randomOption = true;


// function randomizeImgs(){
//   if( randomOption === true){
//     setInterval(() => {

//       let randomNumber = Math.floor(Math.random() * imageArray.length );
    
//       landingPage.style.backgroundImage = 'url("img/'+  imageArray[randomNumber] +'")';
    
//     }, 4000);
    
//   }
// }
// randomizeImgs();

// let nav = document.querySelector("nav");
// let menuIcon = document.querySelector("#menu-icon");
// let navbar = document.querySelector(".navbar-nav");




// menuIcon.onclick = () => {
//   navbar.classList.toggle("active");
// }
// window.onscroll = () => {
//   navbar.classList.remove("active");
// }
// window.addEventListener('scroll', () => {
//     nav.classList.toggle("shadow" , window.scrollY > 0);
// });

const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('shadow', window.scrollY > 0);
  });

let allLis = document.querySelectorAll(".navbar-nav li");
allLis.forEach(li => {
  li.addEventListener("click", () => {
    allLis.forEach(li => li.classList.remove("active"));
    li.classList.add("active");
  });
});