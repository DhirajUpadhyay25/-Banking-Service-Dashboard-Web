

    document.addEventListener("DOMContentLoaded", function () {
     const createBtn = document.getElementById("btn1");
     createBtn.addEventListener("click", function (event) {
     event.preventDefault(); // prevent form submission

        // Get all form input values
        const fullName = document.getElementById("fullName").value;
        const dob = document.getElementById("date").value;
        const gender = document.getElementById("gender1").value;
        var mobile = document.getElementById("mobilen").value;
        const email = document.getElementById("email1").value;
        const aadhaar = document.getElementById("text").value;
        const street = document.getElementById("street").value;
        const city = document.getElementById("city1").value;
        const state = document.getElementById("state1").value;
        const pin = document.getElementById("number1").value;
        const accountType = document.getElementById("accountd").value;
        const username = document.getElementById("username1").value;
        const password = document.getElementById("new-password").value;
        const confirmPassword = document.getElementById("cpassword").value;
        const deposit = document.getElementById("Deposit").value;
        const agreed = document.getElementById("agree").checked;

        if (!agreed) {
            alert("Please agree to the terms & conditions.");
            return;
        }
        if (gender =="select") {
            alert("Please select the gender.");
            return;
        }
        if(fullName.trim() ===""){
            alert("enter your name");
            return;
        }
        if( mobile.length<=9){
            alert("enter your 10 digits  mobile number");
            return;
        }


        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

         const accountNumber= Math.floor(10000+ Math.random()*100001);
         console.log(accountNumber);
         const pinnum= Math.floor(1001+ Math.random()*1001);
         console.log(pinnum);


         let allobj={
            fullName:fullName,
            Dob:dob,
            password:password,
            deposit:deposit,
            mobile:mobile,
            accountNumber:accountNumber,
            pinnum:pinnum,
        }

         let userData= JSON.stringify(allobj);
         localStorage.setItem(fullName, userData);

        // Store all values in localStorage
        localStorage.setItem("gender", gender);
        localStorage.setItem("mobile", mobile);
        localStorage.setItem("email", email);
        localStorage.setItem("aadhaar", aadhaar);
        localStorage.setItem("street", street);
        localStorage.setItem("city", city);
        localStorage.setItem("state", state);
        localStorage.setItem("pin", pin);
        localStorage.setItem("accountType", accountType);
        localStorage.setItem("username", username);
        // localStorage.setItem("password", password); 
        // localStorage.setItem("deposit", deposit);

        console.log("Data saved to localStorage.");
        alert(`Your Account has been created successfully!\n And your Account Number is:${accountNumber}\n and  PIN Is:${pinnum}\n Your Balance is ${deposit}`);
        alert("Account information saved congratulations!");
        window.location.href="main.html";
    });
});
 