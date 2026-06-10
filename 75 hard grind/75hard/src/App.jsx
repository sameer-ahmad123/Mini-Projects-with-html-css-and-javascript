import {useEffect,useState,useRef} from 'react'
import "./App.css"
const App = () => {
  const [seconds, setseconds] = useState(10)
  const [clicks, setClicks] = useState(0)
  const [isClicked, setisClicked] = useState(false)
  const clicksRef = useRef(0)
  const btnref = useRef()
  if(seconds <= 0){

    btnref.disabled = "true"
  }
useEffect(() => {
 if(isClicked && seconds > 0){
  setTimeout(()=>{
setseconds(seconds-1)
  },1000)
 }
 else{
  
 }
}, [isClicked,seconds])

// 1. Figure out how many seconds have actually passed
let timeElapsed = 10 - seconds; 

// 2. Divide clicks by timeElapsed. 
// We use a quick check to prevent dividing by 0 before the game starts!
let cps = timeElapsed > 0 ? (clicks / timeElapsed).toFixed(2) : 0;
  return (
    <div>
      <div className="first">
        <p className='p1'>Time Left : {seconds}</p>
        <p className='p2'>Total Click : {clicks} </p>
        <p className='p3'>Average CPS : {cps}</p>
      </div>
      
       <button onClick={()=>{setisClicked(true)}} className='second'>Start 10s challenge</button>
     
      <button  disabled={seconds === 0} onClick={()=>{setClicks(clicks+1)}} className="third">
        Punch!
      </button>
    </div>
  )
}

export default App