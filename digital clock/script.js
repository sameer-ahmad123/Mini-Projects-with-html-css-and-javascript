
    (async function(){
        await getData()
    })()
let a = document.querySelector("#clock")
function updateClock(){
    let now = new Date()
    a.innerText = now.toLocaleTimeString()
}
setInterval(updateClock,1000)


