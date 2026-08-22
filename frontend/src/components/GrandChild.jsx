import React, { useContext } from 'react'
import { textContext } from "../pages/Home";


const GrandChild = () => {
    const text=useContext(textContext);

  return (
    <div>Recievied text:{text}</div>
  )
}

export default GrandChild