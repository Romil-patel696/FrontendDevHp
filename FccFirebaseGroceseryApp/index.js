import { initializeApp,  } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js";
import {getDatabase, ref, push} from "https://www.gstatic.com/firebasejs/9.15.0/firebase-database.js"
const inputField=document.getElementById("input-field")
const addButton=document.getElementById("add-button")
const appSettings={
    databaseURL: "https://playgroundrp-ab732-default-rtdb.asia-southeast1.firebasedatabase.app/"
}
const app=initializeApp(appSettings)
const database=getDatabase(app)
const moviesInDb=ref(database, "movies")

const list=document.getElementById("shoopingList")

addButton.addEventListener('click', ()=>{
    let inputValue=inputField.value;
    console.log("button  clicked")
    console.log(inputValue)
    push(moviesInDb, inputValue)
    list.innerHTML += `<li>${inputValue}</li>`
     console.log(list.innerHTML);
    inputField.value="";
} );