// let input = document.querySelector("input")

// input.addEventListener("input",()=>{
// input.forEach(element => {
//     element.includes()
// });

// })
// let input = document.querySelector("#password");
// let msg = document.querySelector("#message");

// input.addEventListener("input", () => {
//     let val = input.value;
//     let hasNumber = false;

//     // --- HINT: Use a loop to check for a number ---
//     // Loop through the string 'val'. 
//     // If a character is NOT a number (isNaN), skip it.
//     // If it IS a number, set hasNumber = true;
//  hasNumber = val.split("").some(char => !isNaN(char) && char !== " ");
//     // --- YOUR VALIDATION LOGIC ---
//     if (val.length >= 8 && hasNumber) {
//         input.style.border = "3px solid green";
//         msg.innerText = "Strong Password! ✅";
//         msg.style.color = "green";
//     } else {
//         input.style.border = "3px solid red";
//         msg.innerText = "Must be 8+ chars and include a number ❌";
//         msg.style.color = "red";
//     }
// });
const passInput = document.querySelector("#pass");
const msg = document.querySelector("#msg");
const toggleBtn = document.querySelector("#toggleBtn");

// 1. Validation Logic
passInput.addEventListener("input", () => {
    let val = passInput.value;
    let hasNumber = false;

    // Check every character to see if it's a number
    for (let char of val) {
        if (!isNaN(char) && char !== " ") {
            hasNumber = true;
            break; // Stop looking once we find one number
        }
    }

    // Check conditions
    if (val.length >= 8 && hasNumber) {
        passInput.style.borderColor = "green";
        msg.innerText = "Strong Password! ✅";
        msg.style.color = "green";
    } else {
        passInput.style.borderColor = "red";
        msg.innerText = "Weak: Needs 8+ chars & 1 number ❌";
        msg.style.color = "red";
    }

    // Clean up if input is empty
    if (val === "") {
        passInput.style.borderColor = "#ccc";
        msg.innerText = "Must be 8+ characters with a number";
        msg.style.color = "#666";
    }
});

// 2. Show/Hide Password Feature
toggleBtn.addEventListener("click", () => {
    if (passInput.type === "password") {
        passInput.type = "text";
        toggleBtn.innerText = "🙈";
    } else {
        passInput.type = "password";
        toggleBtn.innerText = "👁️";
    }
});



