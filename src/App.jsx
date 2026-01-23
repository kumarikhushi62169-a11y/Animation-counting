import React from 'react'
import{ useState} from 'react'
import {motion} from 'framer-motion'
import Confetti from 'react-confetti'
import { useEffect } from 'react'


const App = () => {
    const  [count,setCount] = useState(0);
    const [theme,setTheme] = useState('light');
    console.log("hello")

    const [shadowConFetti,setShadowConFetti] = useState(false);

    const togglingTheme = () =>{
        setTheme(prev => prev  === 'light' ? 'dark' : 'light');
    }
    const handleIncrease = () =>{
      // setCount(count + 1);
      setCount (prev => {
        const newCount = prev + 1;
        if (newCount  % 10 === 0) {
          setShadowConFetti(true);
        }
        return newCount;
  })
}
    
  const handleDecrease = () => {
    if (count > 0 ) {
      setCount(count - 1);
    }
  }
   
  const handleReset = () => {
    setCount (0);
  }

  useEffect(() => {
let timer;
if (shadowConFetti) {
  timer = setTimeout(() => {
setShadowConFetti(false);
  },5000)
}
return() => clearTimeout (timer);
  },[shadowConFetti])


  return (
    <div className={`min-h-screen  flex flex-col justify-center items-center ${theme === 'light' ? 'bg-white text-gray-900 ' : 'bg-gray-900 text-white'}`}>
      {shadowConFetti && ( <Confetti 
      width={window.innerWidth}
      height={window.innerHeight}
      style={{position: "fixed", top: 0, left: 0, zIndex: 9999}}
      />
     ) }
<div className=' bg-red-300  rounded-2xl py-12 px-12 flex flex-col gap-5 mt-8'>

      <h1 className='text-3xl font-bold  drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)] mb-6'>Animated Counter App</h1>
     <div className='bg-gray-400  rounded-3xl px-2 py-2'>
      <motion.div 
      initial = {{opacity:0, scale:0.5}}
      animate = {{opacity:1, scale:1}}
      transition = {{duration:0.5}}
      key={count}
      className={`text-6xl font-extrabold text-center drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]  ${count > 0  && count % 10 === 0 ? "text-blue-700" : " "}`}>
      {count}
      </motion.div>
      </div>
      <div className=' bg-amber-300  rounded-3xl py-8 px-8 flex flex-col gap-5 mt-8'>

<button className='px-10 py-2  cursor-pointer rounded-2xl text-white bg-green-500 hover:bg-green-700' onClick={handleIncrease}>
  Increase
</button>

<button className='px-10 py-2  cursor-pointer  rounded-2xl  text-white bg-teal-400 hover:bg-teal-600' onClick={handleDecrease}>
        Decrease
  
</button>

<button className='px-10 py-2 rounded-2xl   cursor-pointer  text-white bg-red-500 hover:bg-red-700' onClick={handleReset}>
        Reset
  
</button>

<button className='px-10 py-2 rounded-2xl   cursor-pointer  text-white bg-gray-900 hover:bg-gray-600' onClick={togglingTheme}>
  Toggle {theme ==='light' ? 'Dark ' : 'Light '}Theme
</button>
      </div>
    </div>
  </div>
  )
}

export default App;
