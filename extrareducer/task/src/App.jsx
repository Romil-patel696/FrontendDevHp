import React, { useReducer, useState } from 'react'
import AddTasks from './component/AddTasks';
import Tasklists from './component/Tasklists';
import { ToDoProvider } from './context';

function App() {


const [tasks, setTasks]=useState(initialTasks);

// handleAddTask : 
// handleChangeTask
// handleDeleteTask
// toogleComplete: 
//reducer
// const [tasks, dispatch]=useReducer(tasksReducer, initialTasks);

//state non reducer
const handleAddTask=(textInp)=>{
   setTasks(old=>
    [
    ...old,
    {
      id : nextId++,
      text: textInp,
      done : false

    }
    ]
   )
}

//reducer
// function handleAddTask(text) {
//   dispatch({
//     type: 'added',
//     id: nextId++,
//     text: text,
//   });
// }
// // console.log(`next id is  ${nextId}`)


// function handleChangeTask(task) {
//   dispatch({
//     type: 'changed',
//     task: task,
//   });
// }

// function handleDeleteTask(taskId) {
//   dispatch({
//     type: 'deleted',
//     id: taskId,
//   });
// }

// function tasksReducer(tasks, action) {
//   if (action.type === 'added') {
//     return [
//       ...tasks,
//       {
//         id: action.id,
//         text: action.text,
//         done: false,
//       },
//     ];
//   }
//    else if (action.type === 'changed') {
//     return tasks.map((t) => {
//       if (t.id === action.task.id) {
//         return action.task;
//       } else {
//         return t;
//       }
//     });
//   } 
//   else if (action.type === 'deleted') {
//     return tasks.filter((t) => t.id !== action.id);
//   } else {
//     throw Error('Unknown action: ' + action.type);
//   }
// }

// const OnChangeTask=(task)=>{
//   setTasks(tasks.map((t)=>{
//     if(t.id==task.id){
//       return task;
//     }
//     else{
//       return t;
//     }
//   }))

// }
// const handleDelete=(taskId)=>{
// setTasks(tasks.filter((t)=> t.id!=taskId))
// }

  return (
   <><ToDoProvider value={{tasks, handleAddTask, handleChangeTask, handleDeleteTask, toogleComplete }}>
    {/* <AddTasks  onAddTask={handleAddtask}></AddTasks> */}
    <AddTasks  onAddTask={handleAddTask}></AddTasks>
    {/* <Tasklists tasks={tasks} onChange={OnChangeTask} onDelete={handleDelete} ></Tasklists> */}
    <Tasklists tasks={tasks} onChange={handleChangeTask} onDelete={handleDeleteTask} ></Tasklists>
    </ToDoProvider>
   </>
  )
}

export default App


let nextId = 3;
const initialTasks = [
  {id: 0, text: 'Visit Kafka Museum', done: true},
  {id: 1, text: 'Watch a puppet show', done: false},
  {id: 2, text: 'Lennon Wall pic', done: false},
];







// previous code up wala is of CAC context api.
// import React, { useReducer, useState } from 'react'
// import AddTasks from './component/AddTasks';
// import Tasklists from './component/Tasklists';

// function App() {


// // const [tasks, setTasks]=useState(initialTasks);

// const [tasks, dispatch]=useReducer(tasksReducer, initialTasks);

// // const handleAddtask=(textInp)=>{
// //    setTasks(old=>
// //     [
// //     ...old,
// //     {
// //       id : nextId++,
// //       text: textInp,
// //       done : false

// //     }
// //     ]
// //    )
// // }

// function handleAddTask(text) {
//   dispatch({
//     type: 'added',
//     id: nextId++,
//     text: text,
//   });
// }
// // console.log(`next id is  ${nextId}`)


// function handleChangeTask(task) {
//   dispatch({
//     type: 'changed',
//     task: task,
//   });
// }

// function handleDeleteTask(taskId) {
//   dispatch({
//     type: 'deleted',
//     id: taskId,
//   });
// }

// function tasksReducer(tasks, action) {
//   if (action.type === 'added') {
//     return [
//       ...tasks,
//       {
//         id: action.id,
//         text: action.text,
//         done: false,
//       },
//     ];
//   }
//    else if (action.type === 'changed') {
//     return tasks.map((t) => {
//       if (t.id === action.task.id) {
//         return action.task;
//       } else {
//         return t;
//       }
//     });
//   } 
//   else if (action.type === 'deleted') {
//     return tasks.filter((t) => t.id !== action.id);
//   } else {
//     throw Error('Unknown action: ' + action.type);
//   }
// }

// // const OnChangeTask=(task)=>{
// //   setTasks(tasks.map((t)=>{
// //     if(t.id==task.id){
// //       return task;
// //     }
// //     else{
// //       return t;
// //     }
// //   }))

// // }
// // const handleDelete=(taskId)=>{
// // setTasks(tasks.filter((t)=> t.id!=taskId))
// // }

//   return (
//    <>
//     {/* <AddTasks  onAddTask={handleAddtask}></AddTasks> */}
//     <AddTasks  onAddTask={handleAddTask}></AddTasks>
//     {/* <Tasklists tasks={tasks} onChange={OnChangeTask} onDelete={handleDelete} ></Tasklists> */}
//     <Tasklists tasks={tasks} onChange={handleChangeTask} onDelete={handleDeleteTask} ></Tasklists>
//    </>
//   )
// }

// export default App


// let nextId = 3;
// const initialTasks = [
//   {id: 0, text: 'Visit Kafka Museum', done: true},
//   {id: 1, text: 'Watch a puppet show', done: false},
//   {id: 2, text: 'Lennon Wall pic', done: false},
// ];