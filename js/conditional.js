// if statements
let age = 15;
if (age < 18) {
    console.log("you can not vote"); 
}
if (age >= 18) {
    console.log("you can vote");
}

// if else statement
let number = 16;
if (number % 2 === 0) {
    console.log("Even number");
} else {
    console.log("odd number");    
}

// else if statement
let mode = "dark";
let color;
if (mode === "dark") {
    color = "black";
} else if (mode === "light") {
    color = "gray";
} else {
    color = "white";
}

console.log(color);


// Ternary operator

let umar = 33;
let result = umar >=18 ? "Adult" : "Not adult";
console.log(result);

// practice 1

let marks = 75;

if (marks > 90) {
    console.log("Grade A");
} else if (marks > 70) {
    console.log("Grade B");
} else if (marks > 35) {
    console.log("Grade C");
} else {
    console.log("Fail");
}

// practice 2
let ages = 20;
let hasLicense = false;

if (ages >= 18) {
    if (hasLicense === true) {
        console.log("You can drive");
    } else {
        console.log("License required");
    }
} else {
    console.log("Not eligible");
}

let agew = 17;
let results = agew >= 18 ? "Adult" : "Minor";
console.log(results);
