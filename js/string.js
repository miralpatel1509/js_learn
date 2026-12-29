let learn = "JavaScript";
console.log(learn);
console.log(learn.length);
console.log(learn[4]);

// template literals
let obj = {
    name : "pen",
    value : 30,
}

console.log(`item name is ${obj.name} and \n price is ${obj.value}`);

console.log(learn.toLocaleUpperCase());
console.log(learn.toLocaleLowerCase());

let trims = "          main string learn      ";
console.log(trims);
console.log(trims.trim());

console.log(learn.slice(1, 5));

let result = learn.concat(trims);
console.log(result);

console.log(learn.replace("Java", "Type"));
console.log(learn.charAt(0));

// lets practice

let username = prompt("Enter a user name : ");
let fullname = "@" + username + username.length
console.log(fullname);


for (let i = 1; i <= 5; i++) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        row = row + "*";
    }

    console.log(row);
}
