// Basic
console.log("Hello, World!");

// Practice - 1
let name = "Miral Patel";
let age = 33;
let isStudent = false;
let address;
let salary = null;

let skills = ["HTML", "CSS","JS"];
const student = {
    fname : "Axay",
    age : 28,
    isgov : true,
}

console.log(typeof name);
console.log(typeof age);
console.log(typeof isStudent);
console.log(typeof address);
console.log(typeof salary);
console.log(typeof skills);
console.log(typeof student);

console.log(skills[0]);
console.log(skills[2]);
console.log(skills[3]);

console.log(student.fname);
console.log(student["age"]);

// Practice - 2
const employee = {
    name : "Miral",
    age : 33,
    skills : ["HTML", "CSS", "JavaScript"],
    experience : 3,
    isAvailable : true,
}

console.log(employee.name);
console.log(employee.skills[0]);
console.log(employee.skills[2]);
console.log(typeof employee);
console.log(Array.isArray(employee.skills));

// Practice - 3
const user = {
    name: "Rahul",
    age: 25,
    skill: ["HTML", "CSS"]
};

user.age = 30;
user.skill.push("JavaScript");
user.city = "Surat";

console.log(user.age);
console.log(user.skill.length);
console.log(user.skill[2]);
console.log(user.city);

// practice - 4
const students = {
    name: "Rahul",
    age: 25
};

students = {
    name: "Amit",
    age: 30
};

console.log(students.name);
console.log(typeof students);