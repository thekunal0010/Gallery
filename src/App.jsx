import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {

  const [userData, setUserData] = useState([])
  const [index, setIndex] = useState(1)

  const getData= async()=>{
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=16`)

    setUserData(response.data);  

  }

  useEffect(function(){
    getData()
  },[index])

  let printUserData=<h3 className='text-gray-400 text-xs absolute top-1/2 left-1/2 translate-y-1/2>'> 'Loading ...'</h3>

  if(userData.length>0){
    printUserData=userData.map(function(elem,k){
      return <div key={k} target='_blank'> 
      <a href={elem.url}>
        <div className='h-40 w-44  rounded-xl overflow-hidden'>
        <img className='h-full w-full object-cover' src={elem.download_url} alt="" />
      </div>
      <h3 className='font-bold text-xl'>{elem.author}</h3>
      </a>
      </div>
    })
  }

  return (
    <div className='bg-black h-screen text-white p-4 overflow-auto'>

      <div className='flex flex-wrap gap-5 p-2 h-[82%]'>
        {printUserData}

      </div>
      <div className='flex justify-center gap-6 items-center p-4'>
        <button 
        onClick={()=>{
          if(index>1){
            setIndex(index-1)
            setUserData([])
          }
        }}
        style={{opacity: index== 1 ? 0.5 : 1}}
        className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2'>Prev</button>
        <button 
        onClick={()=>{
          setIndex(index+1)
          setUserData([])
        }}
        className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2'>Next</button>
      </div>
    </div>
  )
}

export default App
