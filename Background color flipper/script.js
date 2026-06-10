let a = document.querySelector("button")
let body = document.querySelector("body")
a.addEventListener("click",()=>{
let random = Math.floor(Math.random()* 5)
let arr = ["red","blue","green","brown","purple"]
body.style.backgroundColor = `${arr[random]}`
})