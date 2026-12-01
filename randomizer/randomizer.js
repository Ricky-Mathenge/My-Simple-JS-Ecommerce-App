
let characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789,.'!@#$%^&*()_+-=~`[]{}|;:<>?/";


function generateRandomString(length) {
    
    let randomString = "";

    for (let i = 0; i < length; i++) {
        randomString += generateRandomCharacter(characters);
    }

    return randomString;
    
}

function generateRandomCharacter(characters) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    return characters[randomIndex];
}


let randomString = generateRandomString(20);



 /*
let characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789,.'!@#$%^&*()_+-=~`[]{}|;:<>?/";
let randomString = "";

for (let i = 0; i < 20; i++) {
    randomString += characters[Math.floor(Math.random() * characters.length)];
}

-->