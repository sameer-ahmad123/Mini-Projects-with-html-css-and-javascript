let arr = ['apple','banana','pineapple','orange','guava','watermelon','muskmelon']
let input = document.querySelector("input")
input.addEventListener("input",()=>{
if(arr.includes(input.value)){
  console.log(input.value)
}


   
  });
let arr = ['apple', 'banana', 'pineapple', 'orange', 'guava', 'watermelon', 'muskmelon'];
let input = document.querySelector("input");
let resultDiv = document.querySelector("#results"); // Assume you have a div to show results

input.addEventListener("input", () => {
    let query = input.value.toLowerCase(); // Standardize to lowercase
    
    // 1. Filter the array
    let matches = arr.filter((fruit) => fruit.toLowerCase().includes(query));

    // 2. Clear the screen before showing new results
    resultDiv.innerHTML = "";

    // 3. Logic to show results
    if (query === "") {
        resultDiv.innerHTML = "Type to search...";
    } else if (matches.length > 0) {
        matches.forEach((fruit) => {
            resultDiv.innerHTML += `<p>Found: ${fruit}</p>`;
        });
    } else {
        resultDiv.innerHTML = "No matches found ❌";
    }
});'
let arr = ["sameer","fezan","alyan","maham","sara","zain"]
let input = document.querySelector("input")
let msg = document.querySelector("h3")
let btn = document.querySelector("button")
btn.addEventListener("click",()=>{
  let userinput = input.value.toLowerCase();
  let matches = arr.filter((name)=>{
name.toLowerCase().includes(userinput)
  })
msg.innerText = ''
if(userinput == ''){
msg.innerText = 'Type to search....'

}
else if(matches.length > 0){
msg.innerText = `found : ${name}`


}
else{
msg.innerText = `No matches found`

}
})
let arr = [10, 25, 5, 30, 15, 2, 40]
let newarr = []
arr.forEach(element => {
  newarr.push(element - 3) 
});
console.log(newarr)
let a =arr.filter((val)=>{
  return val > 20
})
console.log(a)
let products = [
    { name: "iPhone 15 Pro Max", price: 1200, stock: 4 },
    { name: "Samsung Galaxy A07", price: 200, stock: 0 },
    { name: "Gaming Keyboard", price: 80, stock: 15 },
    { name: "Mouse Pad", price: 15, stock: 0 },
    { name: "Monitor 4K", price: 400, stock: 3 },
    { name: "USB Cable", price: 10, stock: 0 }
];

let btn = document.querySelector("button")
let msg = document.querySelector("h2")

btn.addEventListener("click",()=>{
let a = products.filter((item)=>{
return item.stock > 0;
})
console.log(a)
for(let i of a){
  msg.innerText  += `name : ${i.name} prize : ${i.price}\n`
  
}
})
let arr = ["Buy Milk", "Clean Room", "Study JS", "Go to Gym"]

let input = document.querySelector("input",()=>{
let user = input.value;
let a = arr.filter((item)=>{
  return user == item;
})
console.log(a)
})
let a = document.querySelector(".one")
let b = document.querySelector(".two")
let arr = [85, 42, 76, 33, 90, 55]
let i = []
a.addEventListener("click",()=>{
 let c = arr.filter((val)=>{
    return val >= 50;
  })
  console.log(c)

})
b.addEventListener("click",()=>{
  
 i =arr.filter((val)=>{
return val < 50
})

let bonus =i.map((val)=>{
  return val + 5;
})
console.log(bonus)
})
let arr = ["sameer@gmail.com", "faizan", "test@yahoo.com", "user123"]
let a = document.querySelector(".one")
let valid = arr.filter((val)=>{
  return val.includes("@" && ".")
})
a.addEventListener("click",()=>{
console.log(valid)
})
let products = [
    { name: "iPhone 15 Pro Max", price: 1200, stock: 4 },
    { name: "Samsung Galaxy A07", price: 200, stock: 0 },
    { name: "Gaming Keyboard", price: 80, stock: 15 },
    { name: "Mouse Pad", price: 15, stock: 0 },
    { name: "Monitor 4K", price: 400, stock: 3 },
    { name: "USB Cable", price: 10, stock: 0 }
];
let input = document.querySelector("input")
products.filter((item)=>{
  item.includes(userval)
})
input.addEventListener("input",()=>{
  let userval = input.value;

})
let products = [
    { name: "iPhone 15 Pro Max", price: 1200, stock: 4 },
    { name: "Samsung Galaxy A07", price: 200, stock: 0 },
    { name: "Gaming Keyboard", price: 80, stock: 15 },
    { name: "Mouse Pad", price: 15, stock: 0 },
    { name: "Monitor 4K", price: 400, stock: 3 },
    { name: "USB Cable", price: 10, stock: 0 }
];

const searchBar = document.querySelector("#searchBar");
const resultsDiv = document.querySelector("#results");

searchBar.addEventListener("input", () => {
    let query = searchBar.value.toLowerCase();

    // 1. FILTER: Find items that match the name AND are in stock
    // 2. MAP: Transform the object into a nice HTML string
    let filteredHTML = products
        .filter(item => {
            return item.name.toLowerCase().includes(query) && item.stock > 0;
        })
        .map(item => {
            return `<div class="product-item">${item.name} - $${item.price}</div>`;
        });

    // 3. OUTPUT: Join the array into one big string and show it
    if (query === "") {
        resultsDiv.innerHTML = "<p>Start typing to search available items...</p>";
    } else if (filteredHTML.length > 0) {
        resultsDiv.innerHTML = filteredHTML.join(""); 
    } else {
        resultsDiv.innerHTML = "<p style='color:red;'>No matching items in stock! ❌</p>";
    }
});