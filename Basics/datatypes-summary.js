// Primitive

// 7 types: String, Number, Boolean, null, undefined, Symbol, BigInt

const score = 280;
const scoreValue = 280.35;

const isLoggedIn = false;
const outsideTemp = null;
let userEmail;

const id = Symbol('16');
const anotherId = Symbol('16');

console.log(id === anotherId); // false (each Symbol is guaranteed unique)

const bigNumber = 345654357665435674n;

// Reference (Non-primitive)

// Array, Objects, Functions

const heros = ["shaktiman", "naagraj", "doga"];

let myObj = {
  name: "Ayush",
  age: 32,
};

const myFunction = function () {
  console.log("My World!");
};

console.log(typeof anotherId); // "symbol"

// https://262.ecma-international.org/5.1/#sec-11.4.3
