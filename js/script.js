let name =document.getElementById("name")
let email =document.getElementById("email")
let number =document.getElementById("number")
let password =document.getElementById("password")
let signupBtn =document.getElementById("signupBtn")
let error =document.getElementById("error")
let signup =document.getElementById("signup")
let login =document.getElementById("login")
// ===================================================
let loginEmail =document.getElementById("loginEmail")
let loginPassword =document.getElementById("loginPassword")
let loginBtn =document.getElementById("loginBtn")


signupBtn.addEventListener("click",(e)=>{
    e.preventDefault();
    
    if (name.value ==""){
        error.style.display ="block";
    error.innerText =`Name Is Missing`
    }
    else if (email.value=="") {
    error.style.display ="block";
    error.innerText =`Email Is Missing`
    
    }
    else if (number.value=="") {
    error.style.display ="block";
    error.innerText =`Phone Number Is Missing`;
    
    }
    else if (password.value=="") {
    error.style.display ="block";
    error.innerText =`Password Is Missing`;
    
    }
    else{
        signup.style.display= "none";
        login.style.display ="block";
        location.href="dashboard.html"
    }
})

// ==========================================

loginBtn.addEventListener("click",(e) => {
e.preventDefault();
// let strongPassword = password(`^.{8,}$
// `);
if (loginEmail.value=="mahtab@gmail.com" && loginPassword.value =="123"

) {
   location.href="dashboard.html";
//   console.log("Done")
}

else{
    console.log("error");
    
}
});