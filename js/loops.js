// For loop
for (let i = 1; i <= 5; i++) {
    console.log("JS learning");
}

for (let j = 1; j <= 5; j++) {
   console.log("j = ", j);
}

let sum = 0;
let n = 6;
for (let m = 1; m <= n; m++) {
    sum = sum + m;
}
console.log("sum = ", sum);


// while loop
let s = 1;
while (s <= 7) {
    console.log("s = ", s);
    s++;
}

// do while loop
let t = 1;
do {
    console.log("t = ", t);
    t++;
} while (t <= 5);

// for of loop
let fname = "javascripts";
let size = 0;
for (const j of fname) {
    console.log("j = ", j);
    size++;
}
console.log(size);

// for in loop
let students = {
    fullName : "Miral Patel",
    age : 33,
    isPass : true,
}

for (const key in students) {
    console.log(`${key} : ${students[key]}`); 
}

// print event number 0 to 100

for (let p = 1; p <= 100; p++) {
    if (p % 2 === 0) {
        console.log("Even number = ", p);
    } 
}