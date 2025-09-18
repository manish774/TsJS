const arr = [2, 102, 4, 50, 6, 100, 51];
//Double the value using map
const double = arr.map((x) => x * 2);
console.log("double value", double);

//return only even number
const evenNum = arr.filter((x) => x % 2 == 0);
console.log("even number", evenNum);

//first number greater than 50 in an array
const greterArr = arr.find((x) => x > 50);
console.log("first greater number", greterArr);

//sum of all numbers
const sumArr = arr.reduce((acc, curr) => {
  return (acc = acc + curr);
}, 0);
console.log("sum of all numbers", sumArr);

//String converted to UpperCase
const str = ["priya", "manish", "lovely"];
const strName = str.map((x) => x.toUpperCase());
console.log("all string in upper case", strName);

//return only the objects where age is greater than 18.
const arrObj = [
  { name: "John", age: 25 },
  { name: "Alice", age: 18 },
  { name: "manish", age: 95 },
  { name: "Alice", age: 95 },
  { name: "priyanka", age: 95 },
  { name: "lovelys", age: 95 },
];

const greterObj = arrObj.filter((x) => x.age > 18);
console.log("greater than 18", greterObj);

//Find the first object in the array where name is "Alice"
const findObj = arrObj.find((x) => x.name === "Alice");
console.log("first object name Alice", findObj);

//return a new array containing only the words longer than 5 letters.
const longName = arrObj.filter((x) => x.name.length > 5);
console.log("longer than 5", longName);

//Given an array of objects with {price: number}, calculate the total price
const priceNum = [
  { name: "biscuit", price: 120 },
  { name: "chocloate", price: 20 },
  { name: "refined", price: 220 },
  { name: "oil", price: 140 },
];

const totalPrice = priceNum.reduce((acc, curr) => {
  return acc + curr.price;
}, 0);
console.log("total price", totalPrice);
