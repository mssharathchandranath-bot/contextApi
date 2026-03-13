import React, { useState } from 'react'
import Createdcontexted from './Createdcontexted';

function Contextprovider({children}) {
    const [provider,setProvider]=useState([]);
     const addToCart = (item)=>{
      setProvider((prev)=>[...prev, item])
    }
  return (
    <>
    <Createdcontexted.Provider value={{provider, setProvider, addToCart}} >
        {children}
    </Createdcontexted.Provider>
    </>
  )
}

export default Contextprovider