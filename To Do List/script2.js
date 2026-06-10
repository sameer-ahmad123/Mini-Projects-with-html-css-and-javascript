let inputone = document.querySelector(".input-one");
let pending = document.querySelector(".pending");
let catagoryinput = document.querySelector(".catagory-input");
let addbtn = document.querySelector(".add");
let ul = document.querySelector("ul");
let pendingtask = 0;
       let  toggle = true;
pending.innerText = `${pendingtask} Pending Tasks`;
addbtn.addEventListener("click", () => {

  if (inputone.value.length == 0) {
    alert("Please enter your task first");
  } else {
    // let taskinput = localStorage.setItem()
    pendingtask++;
    let li = document.createElement("li");
    ul.append(li);
    li.classList.add("li");
    let left = document.createElement("div");
    li.append(left);
    left.classList.add("left");
    let check = document.createElement("input");
    check.setAttribute("type", "checkbox");
    left.append(check);
    check.classList.add("checkbox");
    let task = document.createElement("div");
    left.append(task);
    task.innerText = `${inputone.value}`;
    let catagory = document.createElement("div");
    left.append(catagory);
    catagory.innerText = `${catagoryinput.value}`;
    catagory.classList.add("catagory");
    let right = document.createElement("button");
    li.append(right);
    right.innerText = `X`;
    right.classList.add("del-btn");
    // right.addEventListener("click", () => {
    //   li.remove();
    //   pendingtask--;
    //   pending.innerText = `${pendingtask} Pending Tasks`;
    // });
    right.addEventListener("click", () => {
      li.remove();
      
      // ONLY subtract if the checkbox was NOT checked
      if (check.checked === false) {
          pendingtask--;
      }
      
      pending.innerText = `${pendingtask} Pending Tasks`;
    });
  
    pending.innerText = `${pendingtask} Pending Tasks`;

    check.addEventListener("change", () => {
    // We check the exact, current state of this specific checkbox
    if (check.checked === true) {
        // It is checked!
        li.classList.add("check");
        pendingtask--; // Subtract from pending
    } else {
        // It was unchecked!
        li.classList.remove("check");
        pendingtask++; // Add it back to pending
    }
    
    // Update the screen after the math
    pending.innerText = `${pendingtask} Pending Tasks`;
});

    inputone.value = "";
  }
});
