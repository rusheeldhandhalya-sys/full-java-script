"use strict";
// This enables strict mode.

// Strict mode helps catch certain JavaScript mistakes, such as:
// - Assigning values to undeclared variables.
// - Accidentally creating global variables.
// - Some unsafe JavaScript operations.

// js is case sensetive 

console.log("hello") // for write any thing in the op
console.error("this is bug") //to write bug
console.warn("to send warning")
const users = [
    { name: "Hitesh", age: 18 },
    { name: "Rahul", age: 20 }
];

console.table(users); // to write in form of table 

const user = {
    name: "Hitesh",
    age: 18,
    city: "Surat"
};

console.dir(user); // to write inspecting object 



console.log("\x1b[32m%s\x1b[0m", "SUCCESS MESSAGE");

console.log("\x1b[33m%s\x1b[0m", "WARNING MESSAGE");

console.log("\x1b[31m%s\x1b[0m", "ERROR MESSAGE");

console.log("\x1b[34m%s\x1b[0m", "INFO MESSAGE");
// ===========================================================================================================================

const accountId = 144553
let accountEmail = "hitesh@google.com"
var accountPassword = "12345"
// accountCity = "Jaipur"
let accountState;

// Variables = Data Containers
// JavaScript variables are containers for data.

// JavaScript variables can be declared in 4 ways:

// Modern JavaScript
// Using let
// Using const
// Older JavaScript
// Using var (Not Recommended)
// Automatically (Not Recommended)

// accountId = 2 // not allowed

// const can not be change 
// let and var can be change but let is better for the use in the project 

// let is block scoped and it is hoisted but stay in the TDZ Temporal Dead Zone  . it does not attach property in the global scope.
// var is function scope or global scope and Hoisted to the top of its scope and initialized as undefined.it attach property in the global window .

accountEmail = "hc@hc.com"
accountPassword = "21212121"
// accountCity = "Bengaluru"

console.log(accountId);

/*
Prefer not to use var
because of issue in block scope and functional scope
*/


console.table([accountId, accountEmail, accountPassword, accountState])
