let box = document.getElementById("password");
let length = 13;
let capital = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let small = "abcdefghijklmnopqrstuvwxyz";
let number = "0123456789";
let specialCharacters = "*&^%$#@!|\/?";

let allcharacters = capital + small + number + specialCharacters;

function makePassword(){
    let password = "" ;
    let allcharacters = "";

    // password += capital[Math.floor(Math.random() * capital .length)];
    // password += small[Math.floor(Math.random() * small .length)];
    // password += number[Math.floor(Math.random() * number .length)];
    // password += specialCharacters[Math.floor(Math.random() * specialCharacters .length)];

    if(document.getElementById("num").checked){

        allcharacters += number;

    }
    if(document.getElementById("symbol").checked){

        allcharacters += specialCharacters;

    }
    if (document.getElementById("alpha") .checked){

        allcharacters += capital + small;

    }
    if(allcharacters.length ===0){
        alert("Plzz enter")
        return;
    }

    for (let i = 0 ; i < length ; i++){
        password += allcharacters[Math.floor(Math.random() * allcharacters . length)]

    }
    box . value = password; 


}