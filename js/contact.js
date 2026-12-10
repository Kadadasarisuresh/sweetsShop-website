const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyH2pFtDNIQCgUYYOS3LmvHaxDf01ZC7GA2VpKHa7vPjYmuF1Tn3pREH3ioHgDLOyU/exec";

const form = document.getElementById("contactForm");
const submitBtn = document.getElementById("submitBtn");
const popup = document.getElementById("popup");

form.addEventListener("submit", async function(e) {

    e.preventDefault();

    submitBtn.disabled = true;
    submitBtn.innerHTML = "Sending...";

    const data = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value
    };

    try {

        const response = await fetch(SCRIPT_URL, {
            method: "POST",
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if(result.status === "success"){
            document.getElementById("thankYouTitle").innerHTML =
    `Thank You, ${data.name}!`;

            popup.style.display = "flex";

            form.reset();

        }else{

            alert("Submission failed.");

        }

    }catch(error){

        console.log(error);

        alert("Something went wrong.");

    }

    submitBtn.disabled = false;
    submitBtn.innerHTML = "SEND MESSAGE";

});

function closePopup(){

    popup.style.display = "none";

}