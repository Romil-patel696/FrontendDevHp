/* eslint-disable react/prop-types */
import  {useState} from 'react'

function AddTasks({onAddTask}) {
    const[text , setText]=useState('')
    
  return (
    <>
    <input type='text' value={text} onChange={(e)=>setText(e.target.value)}></input>
    <button onClick={()=>{
        setText('')
        onAddTask(text)}}>Add</button>
    </>
  )
}

export default AddTasks