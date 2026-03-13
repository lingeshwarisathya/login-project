function login(){

let email=document.getElementById("email").value
let password=document.getElementById("password").value

if(email=="admin@gmail.com" && password=="1234"){
document.getElementById("message").innerHTML="Login Successful"
document.getElementById("message").style.color="green"
}
else{
document.getElementById("message").innerHTML="Invalid Login Details"
document.getElementById("message").style.color="red"
}

}

function togglePassword(){

let pass=document.getElementById("password")

if(pass.type==="password"){
pass.type="text"
}
else{
pass.type="password"
}

}