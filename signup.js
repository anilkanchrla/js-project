import { authentication, db } from "./fb.js"
import { createUserWithEmailAndPassword, updateProfile } from "https://www.gstatic.com/firebasejs/11.7.1/firebase-auth.js"
import { setDoc, doc } from "https://www.gstatic.com/firebasejs/11.7.1/firebase-firestore.js"


document.addEventListener("DOMContentLoaded", () => {
   let signupform = document.getElementById("signupform")
   signupform.addEventListener("submit", async (a) => {
      a.preventDefault()
      let name = document.getElementById("Name").value
      let email = document.getElementById("Email").value
      let password = document.getElementById("Password").value
      let role = document.getElementById("role").value
      try {
         const userCredentail = await createUserWithEmailAndPassword(authentication, email, password)
         console.log(userCredentail)
         const userdetails = userCredentail.user;


         if (userdetails) {
            alert("signup done my boy!!")
            //  location.href="js.login.html"
         }

         await updateProfile(userdetails, {
            displayName: name,
         })


         await setDoc(doc(db, `${role}`, name), {
            name,
            email,
            role
         })

         window.location.href = "js.login.html";



         console.log(userCredentail)
      } catch (error) {
         console.log(error)
      }



      // location.href="js.login.html"

   })
})
