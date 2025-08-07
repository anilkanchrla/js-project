document.addEventListener("DOMContentLoaded",()=> {
let editform=document.getElementById("editForm")

  const userCredential = localStorage.getItem("userCredential");
  console.log(userCredential)

  const dealerData = JSON.parse(localStorage.getItem("newdelar"));

  console.log("User:", dealerData);
  
})