let playlist = [
  { title: "295", artist: "Sidhu Moose Wala", genre: "Hype" },
  { title: "Softly", artist: "Karan Aujla", genre: "Chill" },
  { title: "So High", artist: "Sidhu Moose Wala", genre: "Hype" },
  { title: "White Brown Black", artist: "Karan Aujla", genre: "Upbeat" },
  { title: "The Last Ride", artist: "Sidhu Moose Wala", genre: "Emotional" }
];
    let input = document.querySelector("input")
    let msg = document.querySelector(".msg")
    input.addEventListener("input",()=>{
      let usertype = input.value.toLowerCase()
      let searchedsong = playlist.filter((Element)=>{
        let songtitle = Element.title.toLowerCase()
        return songtitle.includes(usertype)
      })
      console.log(searchedsong)
    })

let sidhu = document.querySelector(".one")
let karan = document.querySelector(".two")
let ul = document.querySelector("ul")
playlist.forEach(element => {
    let li = document.createElement("li")
ul.append(li)
li.innerText = `Title : ${element.title} Artist : ${element.artist} Genre : ${element.genre}`
});
sidhu.addEventListener("click",()=>{
let sidhusongs = playlist.filter((element)=>{
if(element.artist == 'Sidhu Moose Wala'){
  let li = document.createElement("li")
  ul.append(li)
  li.innerText = `Title : ${element.title} Artist : ${element.artist} Genre : ${element.genre}`
  return element;
}

})
console.log(sidhusongs)
})
 karan.addEventListener("click",()=>{
let karansongs = playlist.filter((element)=>{
if(element.artist == 'Karan Aujla'){
  let li = document.createElement("li")
  ul.append(li)
  li.innerText = `Title : ${element.title} Artist : ${element.artist} Genre : ${element.genre}`
  return element;
}

// })
// console.log(karansongs)
// })
