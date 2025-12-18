import React from 'react'

const Card = ({title}) =>{
  return (
    <h2 style={{
      background: '#990990'
      
    }}>{title}</h2>
  )
  
}

const App = () => {
  return (
    <div>
      <h5>App</h5>
      <Card title="title 1"/>
      <Card title="title 2"/>
      <Card title="title 3"/>
    </div>

    
  )
}

export default App