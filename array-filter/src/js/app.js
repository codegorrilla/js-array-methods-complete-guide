//array filter
const numbers = [1, 2, 3, 4, 5, 6];

//using an arrow function as the callback
const evenNumbers = numbers.filter((num) => num % 2 === 0);

console.log(evenNumbers);

const prices = [200, 300, 250, 400];

const ballCost = prices.filter((price) => price > 250);

console.log(ballCost[1]);
