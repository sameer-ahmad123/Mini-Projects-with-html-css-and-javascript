// let a = document.querySelector("button")
// let h2 = document.querySelector("h2")
// let b = ()=>{
// let now = new Date()

// let hour = now.getHours()
// console.log(hour)
// if(hour <  12){
//     h2.innerText = `Good Morning Sameer`
// }
// if(hour >  12  && hour < 18){
//     h2.innerText = `Good afternoon Sameer`
// }
// if(hour >  18){
//     h2.innerText = `Good night Sameer`
// }

// }
// a.addEventListener("click",()=>{
//     b()
// })
// let a = document.querySelector("button")
// let h2 = document.querySelector("h2")
// let counts = 0;

// a.addEventListener("click",()=>{
// counts++;
// timer()
// })
// let timer = ()=>{
// setTimeout(()=>{
    
// h2.innerText = `Your total clicks are ${counts}`

// },5000)
// }
// let a = document.querySelector("button")
// let h2 = document.querySelector("h2")
// let counts = 0;
// let isTimerRunning = false; // This is our "Gatekeeper"

// a.addEventListener("click", () => {
//     // Check: Has the timer already started?
//     if (!isTimerRunning) { 
//         isTimerRunning = true; // "Open the door" and lock it
        
//         setTimeout(() => {
//             a.disabled = true; // Stop the clicking
//             h2.innerText = `Final Score: ${counts} clicks!`;
//         }, 5000);
//     }

//     counts++; // This still happens every time
//     h2.innerText = `Clicks: ${counts}`;
// });
// let color1 = document.querySelector(".one")
// let color2 = document.querySelector(".two")
// let body = document.querySelector("body")
// function setGradient() {
//     body.style.background = `linear-gradient(to right, ${color1.value}, ${color2.value})`;
// }
// color1.addEventListener("input", setGradient)
// color2.addEventListener("input", setGradient)
let input = document.querySelector("input")
let btn = document.querySelector("button")


btn.addEventListener("click",()=>{
    let j = ''
    let a = input.value;
    for(let i = a.length-1; i >=0;i--){
     j += a[i]

    }
   
    if(input.value.length > 0){
    console.log(j)
    }
     input.value = ''
})
