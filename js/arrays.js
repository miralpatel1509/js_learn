let skill = ["html", "css", "js", "jqury"];
console.log(skill);
console.log(skill[2]);
console.log(skill.length);

let citys = ["Gujrat", "Mumbai", "Pune", "Banglor", "Haidrabad"];

for (const city of citys) {
    console.log(city);
}

let marks = [85, 97, 44, 37, 76, 60];
let sum = 0;
for (let val of marks) {
    sum = sum + val;
}
let avg = sum/marks.length;
console.log(avg);

// Array method

let player = ["Virat", "Rohit", "Rahul", "Gill", "Pant", "Hardik"];
console.log(player);

player.push("Siraj");
console.log(player);
player.unshift("Sachin");
console.log(player);


player.pop();
console.log(player);
player.shift();
console.log(player);

console.log(player.toString());

let bowler = ["Bhumrah", "Kuldeep"];
let team = player.concat(bowler);
console.log(team);

// console.log(player.slice(1, 2));
let list = [1,2,3,4,5,6,7,8,9]
list.splice(2, 2, 101,102);
console.log(list);


let companies = ["bloom", "Micro", "uber", "google", "ibm", "netflix"];

companies.shift();
companies.splice(2, 1, "ola");
companies.push("amazon");

console.log(companies);
