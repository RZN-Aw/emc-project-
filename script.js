let signin =document.querySelector(".sign")
let signinbox =document.querySelector(".signinbox")
signin.addEventListener("click",()=>{
    signinbox.style.display="block"
    popup.style.display="block"

})
let xicn=document.querySelector(".xicn")
xicn.addEventListener("click",()=>{
    signinbox.style.display="none"

})
let popup=document.querySelector(".popup")
xicn.addEventListener("click",()=>{
    popup.style.display="none"

})

let sidenav=document.querySelector(".sidenav")
let menu =document.querySelector("#menu")
let closenav=document.querySelector(".close__button")

menu.addEventListener("click",()=>{
    sidenav.style.right=0
})
closenav.addEventListener("click",()=>{
    sidenav.style.display="none"
})