let one = document.querySelector(".one")
let two = document.querySelector(".two")
let three = document.querySelector(".three")
let four = document.querySelector(".four")
let a = ()=>{
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
console.log("Initializing Hack Program")
one.innerText = "Initializing Hack Program........."
resolve()
        },2000)
    })
}
let b = ()=>{
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
console.log("Hacking user program")
two.innerText = "Hacking user program.............."

resolve()
        },2000)
    })
}
let c = ()=>{
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
console.log("Username found asish")
three.innerText = "Username found asish.............."

resolve()
        },2000)
    })
}
let d = ()=>{
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
console.log("Connecting facebook")
four.innerText = "Connecting facebook............."

resolve()
        },2000)
    })
}
( async function(){
    await a()
    await b()
    await c()
    await d()
})()

