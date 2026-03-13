import React, { useContext } from 'react'
import Createdcontexted from '../Contextapi/Createdcontexted'

function Cartpage() {
    const {provider}=useContext(Createdcontexted);
  return (
    <div>
        <h1>Cartpage</h1>
        {provider.map(item=>(
            <div key={item.id}>
                <img src={item.img} alt={item.name}/>
                <h1>{item.name}</h1>
                <p>{item.price}</p>

            </div>
        ))}
    </div>
  )
}

export default Cartpage