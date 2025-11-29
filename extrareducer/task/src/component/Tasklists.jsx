/* eslint-disable react/prop-types */
// import from 'react'

import { useState } from "react"

function Tasklists({tasks, onChange, onDelete}) {
  return (
    <>
    <ul>
        {
         tasks.map(t=>(
                <li key={t.id}>
                    <Task  task={t} onChange={onChange} onDelete={onDelete}></Task>
                </li>)
         )
        }
       
    </ul>

    </>
  )
}
export default Tasklists

// import React from 'react'

function Task({task, onChange, onDelete}) {

    const[isEditing, setIsEditing]=useState(false);
    let content;
    if(isEditing){
        content=(<>
                    <input value={task.text} onChange={(e)=>{
                        onChange(
                            {
                                ...task,
                                text: e.target.value
                            }
                        )

                    }}></input>
                    <button onClick={()=>setIsEditing(false)}>save</button>
        </>)
    }
    else{
        content=(
            <>
            {task.text}
            <button onClick={()=>setIsEditing(true)} >Edit</button>

            </>
        )
    }
  return (
  <>
  <label>
  <input type="checkbox" checked={task.done} onChange={(e)=>{onChange(
    {
        ...task,
        done : e.target.checked
    }
    )}}>
    </input>
    </label>

    {
        content
    }
    <button onClick={()=>(onDelete(task.id))}>Delete</button>

   </>
  )
}
// /* eslint-disable react/prop-types */
// // import from 'react'

// import { useState } from "react"

// function Tasklists({tasks, onChange, onDelete}) {
//   return (
//     <>
//     <ul>
//         {
//          tasks.map(t=>(
//                 <li key={t.id}>
//                     <Task  task={t} onChange={onChange} onDelete={onDelete}></Task>
//                 </li>)
//          )
//         }
       
//     </ul>

//     </>
//   )
// }
// export default Tasklists

// // import React from 'react'

// function Task({task, onChange, onDelete}) {

//     const[isEditing, setIsEditing]=useState(false);
//     let content;
//     if(isEditing){
//         content=(<>
//                     <input value={task.text} onChange={(e)=>{
//                         onChange(
//                             {
//                                 ...task,
//                                 text: e.target.value
//                             }
//                         )

//                     }}></input>
//                     <button onClick={()=>setIsEditing(false)}>save</button>
//         </>)
//     }
//     else{
//         content=(
//             <>
//             {task.text}
//             <button onClick={()=>setIsEditing(true)} >Edit</button>

//             </>
//         )
//     }
//   return (
//   <>
//   <label>
//   <input type="checkbox" checked={task.done} onChange={(e)=>{onChange(
//     {
//         ...task,
//         done : e.target.checked
//     }
//     )}}>
//     </input>
//     </label>

//     {
//         content
//     }
//     <button onClick={()=>(onDelete(task.id))}>Delete</button>

//    </>
//   )
// }