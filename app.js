const  btn=document.querySelector("button");
const inpt=document.getElementById("password");
const copyIcon = document.getElementById("copy");

const length=10;

function createPassword(){
    let password="";
    let name=prompt("Enter a name for passowrd");
    let number=prompt("Enter any numbers")
    let specialChar="@#*$%><";
    let allChars=name+specialChar+number;

    password+= name[Math.floor(Math.random()*name.length)];
    password+= number[Math.floor(Math.random()*number.length)];
    password+= specialChar[Math.floor(Math.random()*specialChar.length)]

    while(length>=password.length){
        password+=allChars[Math.floor(Math.random()*allChars.length)]
    }

    inpt.value=password;
}

btn.addEventListener("click", createPassword)

copyIcon.addEventListener("click", function(){

if(inpt.value===""){

alert("No password to copy!");

return;

}

navigator.clipboard.writeText(inpt.value);

alert("Password Copied");

});