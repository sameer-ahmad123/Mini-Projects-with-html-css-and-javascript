let btns = document.querySelectorAll("button");
let p = document.querySelector(".p2");
let comp = document.querySelector(".comp");
let user = document.querySelector(".user");
let msg = document.querySelector(".msg");
let reset = document.querySelector(".reset-btn")
let userscore = 0;
let compscore = 0;
reset.addEventListener("click",()=>{
    userscore = 0;
    compscore = 0;
    comp.innerText = `Computer score = ${compscore} `
user.innerText = `User score = ${userscore}`
    msg.innerText = ""
    msg.style.backgroundColor = "white"
    msg.style.border = "0px"
})
msg.style.border = "0px"
btns.forEach((element) => {
  element.addEventListener("click", () => {
    let arr = ["snake", "water", "gun"];
    let random = Math.floor(Math.random() * 3);
    console.log("Comp value :", arr[random]);
    console.log("User value :", element.id);

    if (element.id == arr[random]) {
      msg.style.backgroundColor = "yellow";
      msg.innerText = "Draw";
msg.style.border = "2px  solid black"
comp.innerText = `Computer score = ${compscore} `
user.innerText = `User score = ${userscore}`
    } else if (element.id == "snake" && arr[random] == "water") {
      msg.innerText = `User input = ${element.id}\t\n Comp output = ${arr[random]} \n User Wins!!`;
      userscore++;
      msg.style.backgroundColor = "green";
msg.style.border = "2px solid black"
comp.innerText = `Computer score = ${compscore} `
user.innerText = `User score = ${userscore}`

    } else if (element.id == "snake" && arr[random] == "gun") {
      msg.innerText = `User input = ${element.id}\n Comp output = ${arr[random]} \n Comp Wins!!`;
      msg.style.backgroundColor = "red";
      compscore++;
msg.style.border = "2ps solid black"
comp.innerText = `Computer score = ${compscore} `
user.innerText = `User score = ${userscore}`

    } else if (element.id == "water" && arr[random] == "gun") {
      msg.innerText = `User input = ${element.id}\n Comp output = ${arr[random]} \n User Wins!!`;
      msg.style.backgroundColor = "green";
msg.style.border = "2px solid black"
userscore++;
comp.innerText = `Computer score = ${compscore} `
user.innerText = `User score = ${userscore}`

    } else if (element.id == "water" && arr[random] == "snake") {
      msg.innerText = `User input = ${element.id}\n Comp output = ${arr[random]} \n Comp Wins!!`;
      msg.style.backgroundColor = "red";
msg.style.border = "2px solid black"
compscore++;
comp.innerText = `Computer score = ${compscore} `
user.innerText = `User score = ${userscore}`

    } else if (element.id == "gun" && arr[random] == "snake") {
      msg.innerText = `User input = ${element.id}\n Comp output = ${arr[random]} \n User Wins!!`;
      msg.style.backgroundColor = "green";
msg.style.border = "2px solid black"
userscore++;
comp.innerText = `Computer score = ${compscore} `
user.innerText = `User score = ${userscore}`

    } else if (element.id == "gun" && arr[random] == "water") {
      msg.innerText = `User input = ${element.id}\n Comp output = ${arr[random]} \n Comp Wins!!`;
      msg.style.backgroundColor = "red";
      compscore++;
      comp.innerText = `Computer score = ${compscore} `
user.innerText = `User score = ${userscore}`
msg.style.border = "2px solid black"

    }
  });
});

