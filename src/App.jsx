import React from 'react'
import Fetch from './fetch/Fetch'
import Axios from './fetch/Axios'
import Handling_Loading from './fetch/Handling_Loading'

export default function App() {
  return (
    <div>
      {/* <Fetch/> */}
      {/* { <Axios/> } */}
      { <Handling_Loading/> }
    </div>
  )
}
