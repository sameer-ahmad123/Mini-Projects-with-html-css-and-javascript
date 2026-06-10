let rock = document.querySelector(".one")
let paper = document.querySelector(".two")
let scissors = document.querySelector(".three")
let userscore = document.querySelector(".userscore")
let compscore = document.querySelector(".compscore")
let msg = document.querySelector(".msg")
let rez = document.querySelector(".rez")
let a= 0;
let b = 0;
compscore.innerText = `Computer Score : ${b}`
userscore.innerText = `User Score : ${a}`
rock.addEventListener("click",()=>{
    let compChoice = Math.floor(Math.random() * 3)
let arr = ["rock","paper","scissors"]
    if(rock.id == arr[compChoice]){
        console.log("draw")
rez.innerText = "Draw"
    msg.innerText = `User Choice = ${rock.id}\n Comp choice = ${arr[compChoice]}\n `

    }
    else if(arr[compChoice] == "paper"){
        console.log("comp wins!")
rez.innerText = "Comp Wins!...."
    msg.innerText = `User Choice = ${rock.id}\n Comp choice = ${arr[compChoice]}\n `
b++;
compscore.innerText = `Computer Score : ${b}`
    }
    else if(arr[compChoice] == "scissors"){
        console.log("user wins!")
rez.innerText = "User Wins!...."
    msg.innerText = `User Choice = ${rock.id}\n Comp choice = ${arr[compChoice]}\n `
a++;

userscore.innerText = `User Score : ${a}`


    }
  winner()
})
paper.addEventListener("click",()=>{
    let compChoice = Math.floor(Math.random() * 3)
let arr = ["rock","paper","scissors"]
    if(paper.id == arr[compChoice]){
        console.log("draw")
rez.innerText = "Draw"
    msg.innerText = `User Choice = ${paper.id}\n Comp choice = ${arr[compChoice]}\n `

    }
    else if(arr[compChoice] == "scissors"){
        console.log("comp wins!")
rez.innerText = "Comp Wins!...."
    msg.innerText = `User Choice = ${paper.id}\n Comp choice = ${arr[compChoice]}\n `
b++;
compscore.innerText = `Computer Score : ${b}`
    }
    else if(arr[compChoice] == "rock"){
        console.log("user wins!")
rez.innerText = "User Wins!...."
    msg.innerText = `User Choice = ${paper.id}\n Comp choice = ${arr[compChoice]}\n `
a++;

userscore.innerText = `User Score : ${a}`


    }
  winner()
  
})
scissors.addEventListener("click",()=>{
    let compChoice = Math.floor(Math.random() * 3)
let arr = ["rock","paper","scissors"]
    if(scissors.id == arr[compChoice]){
        console.log("draw")
rez.innerText = "Draw"
    msg.innerText = `User Choice = ${scissors.id}\n Comp choice = ${arr[compChoice]}\n `

    }
    else if(arr[compChoice] == "rock"){
        console.log("comp wins!")
rez.innerText = "Comp Wins!...."
    msg.innerText = `User Choice = ${scissors.id}\n Comp choice = ${arr[compChoice]}\n `
b++;
compscore.innerText = `Computer Score : ${b}`
    }
    else if(arr[compChoice] == "paper"){
        console.log("user wins!")
rez.innerText = "User Wins!...."
    msg.innerText = `User Choice = ${scissors.id}\n Comp choice = ${arr[compChoice]}\n `
a++;

userscore.innerText = `User Score : ${a}`


    }
  winner()
  
})
function winner(){
    if(a > 5){
        userscore.innerText = "You Won!...You are the champion"
        compscore.innerText = ''
       
    }
    else if(b > 5){
        compscore.innerText = "You lose!...Comp is the champion"
        userscore.innerText = ''


    }
    
}