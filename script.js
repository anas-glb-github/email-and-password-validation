let form = document.querySelector("form");
let email = document.querySelector("#email");
let password = document.querySelector("#password");

form.addEventListener("submit",function(val){
    val.preventDefault();
    document.querySelector("#emailError").textContent = "";
    document.querySelector("#passwordError").textContent = "";
     document.querySelector("#resultmessage").textContent = "";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
     
    let emailans = emailRegex.test(email.value);
    let passwordans = passwordRegex.test(password.value);
     let isvalid = true;
    if(!emailans){
        document.querySelector("#emailError").textContent ="Email is incorrect";
        document.querySelector("#emailError").style.display = "initial";
        isvalid = false;
    }
    if(!passwordans){
        document.querySelector("#passwordError").textContent = "Password is incorrect";
        document.querySelector("#passwordError").style.display = "initial";
        isvalid = false;
    }
    if(isvalid){
        document.querySelector("#resultmessage").textContent = "EveryThing is Correct ✅";
         document.querySelector("#resultmessage").style.color = "green";
    }
});