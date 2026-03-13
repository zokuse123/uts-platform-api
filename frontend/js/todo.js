const API="http://localhost:3000/api"

const token=localStorage.getItem("token")

// kalau tidak ada token balik ke login
if(!token){
window.location="login.html"
}

async function loadTodos(){

const res=await fetch(API+"/todos",{
headers:{
Authorization:"Bearer "+token
}
})

const data=await res.json()

const list=document.getElementById("todoList")

list.innerHTML=""

data.data.forEach(todo=>{

const div=document.createElement("div")

div.className="todo-item"

div.innerHTML=`
<span>${todo.title}</span>
<button onclick="deleteTodo(${todo.id})">Delete</button>
`

list.appendChild(div)

})

}

async function addTodo(){

const title=document.getElementById("todoInput").value

if(!title) return

await fetch(API+"/todos",{

method:"POST",

headers:{
"Content-Type":"application/json",
Authorization:"Bearer "+token
},

body:JSON.stringify({title})

})

document.getElementById("todoInput").value=""

loadTodos()

}

async function deleteTodo(id){

await fetch(API+"/todos/"+id,{

method:"DELETE",

headers:{
Authorization:"Bearer "+token
}

})

loadTodos()

}

function logout(){

localStorage.removeItem("token")

window.location="login.html"

}

loadTodos()