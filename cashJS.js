// console.log("hello js");

// document.addEventListener("DOMContentLoaded", function (){
//      const checkBtn = document.getElementById("checkBtn");
//      const btn= document.getElementById("btn");

//      let usercheck=null;
//      console.log("hello js");

//      checkBtn.addEventListener("click", function (event) {
//      event.preventDefault();
    
//      let holderName = document.getElementById("holderName").value.trim().toLowerCase();
//      let accountNumber1=document.getElementById("accountNumber").value.trim();
//      let pin= document.getElementById("pin").value.trim();
//      let amount=document.getElementById("amount").value.trim();

//      let prevBalance=document.getElementById("prevBalance");
//      let newBalance=document.getElementById("newBalance");
//      let infoBox=document.getElementById("infoBox");


//      let keys=null;
//      for(let i=0;i< localStorage.length; i++){
//       let key =localStorage.key(i);
//       if(key.toLowerCase()===holderName){
//         keys=key;
//         break;
//       }
//      }

//      if (!keys){
//       alert("no account found with this Holder Name");
//       return;
//      }


//      let data= JSON.parse(localStorage.getItem(keys));
//       let webAccount=String(data.accountNumber);
//       let webPin=String(data.pinnum);
//       let webDeposit=Number(data.deposit);

       
//        if(accountNumber1 !==webAccount){
//         alert("Account Number Enter was Wrong");
//         return;
//        }
       
//         if (pinn !== webPin) {
//             alert("PIN does not match.");
//             return;
//         }

//         if (amount === "" || isNaN(amount) || Number(amount) <= 0) {
//             alert("Please enter a valid amount.");
//             return;
//         }

//         prevBalance.value.innerHTML=`${webDeposit}`;
//         newBalance.value.innerHTML= Number(amount)+webAccount;

//         usercheck={
//           key:keys,
//           updatedObj:{
//             ...data,
//             deposit:newBalance,
//           }
//         }; 
//   });


//      btn.addEventListener('click',function(event)){
//       event.preventDefault();

//       if(!usercheck){
//          alert("Please check your details first using the 'verify Details' button.");
//          return;
//       }
//        alert("Cash Deposited Successfully!");
//        window.location.href="/main.html";
//      }

//  });


document.addEventListener('DOMContentLoaded', function () {
    const checkBtn = document.getElementById("checkBtn");
    const submitBtn = document.getElementById("btn");

    let validatedUser = null; // temporary storage after check

    // ✅ CHECK DETAILS BUTTON
    checkBtn.addEventListener('click', function (event) {
        event.preventDefault();

        let holderName = document.getElementById("holderName").value.trim().toLowerCase();
        let accountNumber1 = document.getElementById("accountNumber").value.trim();
        let pinn = document.getElementById("pin").value.trim();
        let amount = document.getElementById("amount").value.trim();

        let prevBalanceField = document.getElementById("prevBalance");
        let newBalanceField = document.getElementById("newBalance");
        let infoBox = document.getElementById("infoBox");

        let matchedKey = null;
        for (let i = 0; i < localStorage.length; i++) {
            let key = localStorage.key(i);
            if (key.toLowerCase() === holderName) {
                matchedKey = key;
                break;
            }
        }

        if (!matchedKey) {
            alert("No account found with this holder name.");
            return;
        }

        let data = JSON.parse(localStorage.getItem(matchedKey));
        let webAccount = String(data.accountNumber);
        let webPin = String(data.pinnum);
        let webDeposit = Number(data.deposit);

        if (accountNumber1 !== webAccount) {
            alert("Account number does not match.");
            return;
        }

        if (pinn !== webPin) {
            alert("PIN does not match.");
            return;
        }

        if (amount === "" || isNaN(amount) || Number(amount) <= 0) {
            alert("Please enter a valid amount.");
            return;
        }

        // Display previous and new balance
        prevBalanceField.value = `₹${webDeposit}`;
        let newBalance = webDeposit + Number(amount);
        newBalanceField.value = `₹${newBalance}`;

        // Display result
        infoBox.innerHTML = `
            Details Verified!<br>
            Previous Balance : ₹${webDeposit}<br>
            Amount to Deposit : ₹${amount}<br>
            Total Balance: ₹${newBalance}
        `;

        validatedUser = {
            key: matchedKey,
            updatedObj: {
                ...data,
                deposit: newBalance
            }
        };
    });

    // ✅ SUBMIT BUTTON
    submitBtn.addEventListener('click', function (event) {
        event.preventDefault();

        if (!validatedUser) {
            alert("Please check your details first using the 'Check Details' button.");
            return;
        }

        // Save to localStorage
        localStorage.setItem(validatedUser.key, JSON.stringify(validatedUser.updatedObj));

        alert(`Cash Deposited Successfully!\nNew Balance: ₹${validatedUser.updatedObj.deposit}`);
        window.location.href = "/main.html";
    });
});





