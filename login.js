
import { authentication, db } from "./fb.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.7.1/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/11.7.1/firebase-firestore.js";

document.addEventListener("DOMContentLoaded", () => {
    let loginform = document.getElementById("loginform");

    loginform.addEventListener("submit", async (e) => {
        e.preventDefault();

        const email = document.getElementById("Email").value;
        const password = document.getElementById("Password").value;
        const role = document.getElementById("role").value;


        try {
            const userCredential = await signInWithEmailAndPassword(authentication, email, password);
            console.log(userCredential)
            const head_name = userCredential.user.displayName;
            console.log(head_name)
            const docref=doc(db,`${role}`,userCredential.user.displayName)
            console.log(docref)
            const finalhead=await getDoc(docref)
            console.log(finalhead)

            if(finalhead){
                console.log(userCredential)
                 alert ("login sucecessfully")

                  
                  const userdata={
                    email:email,
                    role:role,
                    name:head_name
                  }

                 localStorage.setItem("userCredential",JSON.stringify(userdata))
                 window.location.href = "dash.html";



            }



        } catch (error) {
            console.error("Login failed:", error.message);
            alert("Login failed. Please check your email or password.");
        }
    });
});



