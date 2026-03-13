import React, { useState } from 'react'
import Createdcontexted from './Createdcontexted';

function test({Children}) {
    const [count, setCount]= useState();
   const addToCart = (items) => {
        setCount((prev)=>[...prev,items])
    }
  return (
    <>
    <Createdcontexted.Provider value={{count, setCount, addToCart}} >
    {Children}
    </Createdcontexted.Provider>
    </>
  )
}

export default test