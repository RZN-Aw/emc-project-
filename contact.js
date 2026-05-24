
let sidenav=document.querySelector(".sidenav")
let menu =document.querySelector("#menu")
let closenav=document.querySelector(".close__button")

menu.addEventListener("click",()=>{
    sidenav.style.right=0
})
closenav.addEventListener("click",()=>{
    sidenav.style.display="none"
})