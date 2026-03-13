const API="http://localhost:3000/api"

async function register(){

const email=document.getElementById("email").value
const password=document.getElementById("password").value

await fetch(API+"/auth/register",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({email,password})
})

alert("Register berhasil")

window.location="login.html"

}

async function login(){

const email=document.getElementById("email").value
const password=document.getElementById("password").value

const res=await fetch(API+"/auth/login",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({email,password})
})

const data=await res.json()

localStorage.setItem("token",data.token)

window.location="dashboard.html"

}