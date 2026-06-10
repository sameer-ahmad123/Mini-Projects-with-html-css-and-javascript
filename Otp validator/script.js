let input = document.querySelector("input")
let a = document.querySelector(".one")
let b = document.querySelector(".two")
let msg = document.querySelector("div")
let i = 0;
function otp(){
     i = Math.floor((Math.random() * 9000) + 1000)
alert(i)

}
setTimeout(()=>{
i = 0;
     msg.innerText = `Otp has expired`

},7000)
a.addEventListener("click",()=>{
otp()
})
b.addEventListener("click",()=>{
if(input.value == i){
     msg.innerText = `Verified successfully`
}
else{
    msg.innerText = `Wrong otp`
}
})