// Array handbook
// Array:   push(), pop(), shift(), unshift(), splice(), slice(),
// concat(), forEach(), map(), filter(), reduce(), find(), sort()

// push() -> Add element(s) to the end
let arr = [1, 2];
arr.push(3); 
console.log(arr) // [1,2,3]

// pop() -> Remove last element
let arr2 = [1, 2, 3];
arr2.pop(); 
console.log(arr2) // → [1, 2]

// shift() — Remove first element
let arr3 = [1, 2, 3];
arr3.shift(); 
console.log(arr3) // → [2, 3]

// unshift() — Add element(s) to the beginning
let arr4 = [2, 3];
arr4.unshift(1); 
console.log(arr4)// → [1, 2, 3]

// concat() - Merge arrays
let a = [1, 2], b = [3, 4];
let merged = a.concat(b);
console.log(merged)// → [1, 2, 3, 4]


/*
  array.splice(start, deleteCount, item1, item2, ...)
| Parameter           | Meaning                      |
| ------------------- | ---------------------------- |
| `start`             | Index where changes begin    |
| `deleteCount`       | Number of elements to remove |
| `item1, item2, ...` | Items to add (optional)      |
*/
// splice(start, deleteCount, ...items) — Add/Remove elements
let arr5 = [1, 2, 3, 4];
arr5.splice(1, 2, 9, 9); // remove 2 elements starting at index 1, insert 9,9
console.log(arr5) //  [1,9,9,4]


// slice(start, end) — Copy part of array (non-destructive)
let arr6 = [1, 2, 3, 4];
let part = arr.slice(1, 3);
console.log(part) // part → [2, 3],  arr remains same
console.log(arr6) // 


// sort
let numbers = [10, 1, 21];
numbers.sort();
console.log(numbers); // [1, 10, 21]  (string comparison!)

let numbers1 = [10, 1, 21];
numbers1.sort((a, b) => a - b);
console.log(numbers1); // [1, 10, 21]


// map
/*
array.map(function(currentValue, index, array) {
  // return new value
});
| Parameter      | Meaning                                   |
| -------------- | ----------------------------------------- |
| `currentValue` | The current element being processed       |
| `index`        | *(optional)* index of the current element |
| `array`        | *(optional)* the original array           |
*/
const nums = [1, 2, 3, 4];
const doubled = nums.map(function(num) {
  return num * 2;
});
console.log(doubled); // [2, 4, 6, 8]


// find()
/*
  array.find(callbackFunction);
*/
let numbers2 = [5, 12, 8, 130, 44];
let result = numbers2.find(num => num > 10);
console.log(result); // Output: 12


//  filter()
//array.filter(callback(element, index, array), thisArg)
const numbers3 = [1, 2, 3, 4, 5, 6];
const evenNumbers = numbers3.filter(num => num % 2 === 0);
console.log(evenNumbers); // [2, 4, 6]


// reduce()
// array.reduce(callback(accumulator, currentValue, index, array), initialValue)
const numbers4 = [1, 2, 3, 4];
const sum = numbers4.reduce((total, num) => total + num, 0);
console.log(sum); // 10


// forEach()
/*
array.forEach(callback(element, index, array), thisArg)

| Parameter            | Meaning                   |
| -------------------- | ------------------------- |
| `element`            | Current item in the array |
| `index` *(optional)* | Position of the item      |
| `array` *(optional)* | The full array            |
*/
const numbers5 = [10, 20, 30];

numbers5.forEach(num => {
  console.log(num);
});
// Output:
// 10
// 20
// 30

/*
| Method         | Returns                                 | Output type                      | When to use                                                  |
| -------------- | --------------------------------------- | -------------------------------- | ------------------------------------------------------------ |
| **`map()`**    | A new array with transformed values     | Array                            | To *modify* each item (e.g., double numbers, extract fields) |
| **`find()`**   | The *first* matching element            | Single value or `undefined`      | To *search* for a single item                                |
| **`filter()`** | A new array with only matching elements | Array                            | To *select* items that meet a condition                      |
| **`reduce()`** | A single combined value                 | Number, object, string, array... | To *summarize or accumulate* values                          |
*/

