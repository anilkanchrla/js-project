import { doc, getDoc, updateDoc, arrayUnion } from "https://www.gstatic.com/firebasejs/11.7.1/firebase-firestore.js";
import { db } from "./fb.js";

document.addEventListener("DOMContentLoaded", () => {

    const userName = JSON.parse(localStorage.getItem("userCredential"));
    console.log(userName)
    if (userName) {

        let dealName = document.getElementById("userName")
        dealName.innerText = `${userName.name}`;
    }

    document.getElementById("logoutBtn").addEventListener("click", function () {
        localStorage.removeItem("user");
        sessionStorage.removeItem("user");

        window.location.href = "js.login.html";
    });


    let addstock = document.getElementById("addstock")
    addstock.addEventListener("click", () => {
        let delarmodel = document.getElementById("delarModal")
        let showdelarmodal = new bootstrap.Modal(delarmodel)
        showdelarmodal.show()

        let sub_btn = document.getElementById("sub_btn")
        sub_btn.addEventListener("click", async () => {
            let delarimg = document.getElementById("dealerImage").value;
            let delarname = document.getElementById("dealName").value;
            let shopno = document.getElementById("shopeNo").value;
            let village = document.getElementById("villageShop").value;
            let rice = document.getElementById("rice quantity").value;
            let pulses = document.getElementById("pulses quantity").value;
            let sugar = document.getElementById("sugar quantity").value;
            let pepole = document.getElementById("pepole").value;

            const newdelar = {
                delarimg,
                delarname,
                shopno,
                village,
                rice,
                pulses,
                sugar,
                pepole
            }

            let role = userName.role;
            console.log(role)

            let docref = doc(db, userName.role, userName.name)
            console.log(docref)
            let docr = await getDoc(docref)

            if (docr.exists()) {
                await updateDoc(docref, {
                    userName: {
                        email: userName.email,
                        name: userName.name,
                        role: userName.role
                    },
                    products: arrayUnion(newdelar)
                })
                alert("new delar data added")
            }
            showdelarmodal.hide();
        })
    })

    let showshops = document.getElementById("all_shops");
    showshops.addEventListener("click", async () => {
        const delar_datails = doc(db, userName.role, userName.name)
        console.log(delar_datails)

        const delarfinaldetails = await getDoc(delar_datails)
        console.log(delarfinaldetails)

        if (delarfinaldetails.exists()) {
            const product = delarfinaldetails.data()
            console.log(product)
            let final = product.products

            let data = localStorage.setItem("newdelar", JSON.stringify(final))
            console.log(data)


            if (final.length > 0) {
                renderproducts(final)
            } else {
                alert('no any delar details')
            }
            console.log(final, "products")
        }
    });

    let delarsconatiner = document.getElementById("delarsconatiner")
    let finaldelar = JSON.parse(localStorage.getItem("newdelar")) || []
    console.log(finaldelar)

    function renderproducts(a) {
        delarsconatiner.innerHTML = ""
        console.log(a)

        a.forEach((product) => {
            let delarcard = document.createElement("div")
            delarcard.classList.add("dealer-card");


            delarcard.innerHTML = `
            <img src="${product.delarimg}" alt="Dealer Image" class="dealer-image" />
            <p>Delar name:${product.delarname}</p>
            <p>Shope No:${product.shopno}
            <p>Village of shop:${product.village}</p>
              <div class="quantities">
                <span><strong>Rice:</strong> ${product.rice}</span>
                <span><strong>Pulses:</strong> ${product.pulses}</span>
                <span><strong>Sugar:</strong> ${product.sugar}</span>
              </div>
           

            <p>Num Of Pepole:${product.pepole}</p>
            <button class="edit_stock">edit stock</button>
            `

            delarsconatiner.append(delarcard)

            function saveStock(index){
                const rice= parseInt(document.getElementById(`rice-${index}`).value);
                const pulses=parseInt(document.getElementById(`pulses${index}`).value);
                const sugar=parseInt(document.getElementById(`sugar${index}`).value);


                dealers[index].rice=rice;
                dealers[index].pulses=pulses;
                dealers[index].sugar=sugar;

                editingIndex = null;
                renderCards();
            }

            const editbutton = delarcard.querySelector(".edit_stock")
            editbutton.addEventListener("click", () => {
                const query = new URLSearchParams({
                    name: product.delarname,
                    shopno: product.shopno,
                    village: product.village,
                    rice: product.rice,
                    pulses: product.pulses,
                    sugar: product.sugar,
                    pepole: product.pepole
                })
                window.location.href = "edit.html"
            })
        });
    }

    renderproducts(finaldelar)
});


