let time = document.querySelector(".time")
let one = document.querySelector(".start")
let two = document.querySelector(".stop")
let three = document.querySelector(".lap")
let now = new Date()
time.innerText = `${now.toLocaleTimeString()}`