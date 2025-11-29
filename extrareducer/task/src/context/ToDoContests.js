/* eslint-disable no-undef */

import { createContext, useContext } from "react";
//created  a contect which will store the values 
export const  ToDoContext=createContext({
   tasks:[
        {id: 0, text: 'Visit Kafka Museum', done: true}
        
    ],
    //method are declared  here but  we will definde it later in app.jsx
    handleAddTask : (todos)=>{},
    handleChangeTask : (id,tasks)=>{},
    handleDeleteTask : (id,tasks)=>{},
    toogleComplete: (id)=>{}

});

export const useToDo=()=>{
    return useContext(ToDoContext);
}

export const ToDoProvider=ToDoContext.Provider;