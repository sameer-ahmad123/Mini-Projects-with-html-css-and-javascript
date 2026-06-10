let height = document.querySelector(".height")
let weight = document.querySelector(".weight")
let calculate = document.querySelector("button")
let msg = document.querySelector("h2")
calculate.addEventListener("click",()=>{
    let a = Number(height.value)
    let b = Number(weight.value)
    let bmi = b/(a * a)
    console.log(bmi)
    if(bmi > 18.4 && bmi < 24.9){
        msg.innerText = `Your bmi = ${bmi} and your weight is healthy`
        msg.style.color = "green"

    }
    else if(bmi < 18.4){
        msg.innerText = `Your bmi = ${bmi} and you are underweight`
        msg.style.color = "red"  
    }
    else if(bmi > 24.9){
        msg.innerText = `Your bmi = ${bmi} and your weight is high`
        msg.style.color = "red"  
    }

})