let input = document.querySelector("input")
let btn = document.querySelector("button")
let msg = document.querySelector("div")
let counts = document.querySelector(".counts")
let count = 1;
let random = Math.floor(Math.random() * 101)
console.log(random)
btn.addEventListener("click",()=>{
counts.innerText = `Counts : ${count}`
count++;
    if(input.value == ''){
           msg.innerText = 'Please Enter any number first'
        msg.style.backgroundColor = "red"
    }
   else if(input.value == random){
        msg.innerText = 'Congratulations...!..You Guess the right number'
        msg.style.backgroundColor = "green"
    }
    else if((Math.abs(random - input.value )) > 30 ){
             msg.innerText = 'Too far'
        msg.style.backgroundColor = "red"
    }
    else if((Math.abs(random - input.value )) > 20 ){
             msg.innerText = 'Little close!'
        msg.style.backgroundColor = "orange"
    }
    else if((Math.abs(random - input.value )) > 10 ){
             msg.innerText = 'Too close'
        msg.style.backgroundColor = "yellow"
    }
    else if((Math.abs(random - input.value )) > 5 ){
             msg.innerText = 'You almost got it'
        msg.style.backgroundColor = "greenyellow"
    }
})