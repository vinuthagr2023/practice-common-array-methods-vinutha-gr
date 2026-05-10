// 1: Create the Order System
let drinks = ["Latte", "Tea", "Espresso"];
let pastries = ["Croissant", "Muffin", "Bagel"];

/*Log the number of drinks and number of pastries by using .length on each
row.*/

console.log("drinks length", + drinks.length);
console.log("pastries length", +pastries.length);

// Access Orders Using Bracket Notation
// first drink
console.log("drinks first value", + drinks[0]);

// last pastry
console.log("last pastry ", + pastries[2]);

// another combination
console.log("drink[1] " , + drinks[1]);   // Tea
console.log("pastries[0] ", + pastries[0]);  // Croissant

// Access Orders Dynamically with Variables
let drinkIndex = 2;
let pastryIndex = 1;

console.log("drinks[2] is ",+drinks[drinkIndex]);
console.log("pastries[1] is ", + pastries[pastryIndex]);

//loop through drinks using .length
for (let i = 0; i < drinks.length; i++) {
  console.log(`drinks ${i} is`, drinks[i]);
}

// Add a New Order & Track Length
// add new drink
drinks.push("Flat White");

// log updated length
console.log("updated drinks length is ", + drinks.length);

//Dynamic access using Variables
let index1 = 0;
let index2 = drinks.length - 1;

console.log(`drinks ${index1} is ${drinks[index1]}`); // first drink
console.log(`drinks ${index2} is ${drinks[index2]}`); // last drink