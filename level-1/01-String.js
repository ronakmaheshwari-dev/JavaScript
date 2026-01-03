/*
Strings in JS
│
├─ 1. Basics
│   ├─ Declaration
│   │   ├─ Single quotes: 'Hello'
│   │   ├─ Double quotes: "Hello"
│   │   └─ Backticks: `Hello`
│   ├─ Concatenation
│   │   ├─ Using + operator
│   │   └─ Using template literals `${var}`
│   └─ Length
│       └─ str.length
│
├─ 2. Access & Iteration
│   ├─ Access by index: str[0], str[str.length-1]
│   └─ Loop
│       ├─ for loop
│       └─ for...of loop
│
├─ 3. Common String Methods (Intermediate)
│   ├─ Case Conversion: toUpperCase(), toLowerCase()
│   ├─ Trimming: trim(), trimStart(), trimEnd()
│   ├─ Substrings: slice(), substring(), substr()
│   ├─ Replace: replace(), replaceAll()
│   ├─ Search: includes(), startsWith(), endsWith(), indexOf(), lastIndexOf()
│   ├─ Split & Join: split(), join()
│   └─ Character: charAt(), charCodeAt()
│
├─ 4. Template Literals
│   ├─ Multiline strings
│   ├─ Interpolation: `${expression}`
│   └─ Tagged templates
│
├─ 5. Advanced Techniques
│   ├─ Regular Expressions: match(), test(), replace(regex)
│   ├─ String Padding: padStart(), padEnd()
│   ├─ Reversing Strings: split("").reverse().join("")
│   ├─ Unicode & Emojis: "\u{1F600}"
│   ├─ Immutability: strings cannot be changed in place
│   └─ Advanced Formatting: tagged templates, custom string processors
│
└─ 6. Performance Tips
    ├─ Use template literals instead of +
    ├─ Use join() in loops for concatenation
    └─ Avoid repeated string operations in heavy loops
*/
let x = 12.3456;
// number.toFixed(digits)
x.toFixed(2); // "12.35"
x.toFixed(0); // "12"

// number.toPrecision(precision)
x.toPrecision(3); // "12.3"
x.toPrecision(5); // "12.346"
x.toPrecision(2); // "12"

/*
| Method               | What it does             | Returns |
| -------------------- | ------------------------ | ------- |
| `toFixed()`          | Fixed decimal places     | String  |
| `toPrecision()`      | Total significant digits | String  |
| `Number.toString()`  | Number → text            | String  |
| `Boolean.toString()` | Boolean → text           | String  |
*/


/*
| Name            | Type     | Syntax                                     | Description                             | Example                       | Output          |
| --------------- | -------- | ------------------------------------------ | --------------------------------------- | ----------------------------- | --------------- |
| `length`        | Property | `string.length`                            | Counts characters in string             | `"Hello".length`              | `5`             |
| `indexOf()`     | Method   | `string.indexOf(searchValue, start?)`      | First index of substring                | `"hello".indexOf("l")`        | `2`             |
| `lastIndexOf()` | Method   | `string.lastIndexOf(searchValue, start?)`  | Last index of substring                 | `"hello".lastIndexOf("l")`    | `3`             |
| `slice()`       | Method   | `string.slice(start, end?)`                | Extracts part (supports negative index) | `"Hello".slice(1,4)`          | `"ell"`         |
| `substring()`   | Method   | `string.substring(start, end?)`            | Extracts part (**no negative index**)   | `"Hello".substring(1,4)`      | `"ell"`         |
| `replace()`     | Method   | `string.replace(searchValue, newValue)`    | Replaces **first** match                | `"a-b-a".replace("a","x")`    | `"x-b-a"`       |
| `replaceAll()`  | Method   | `string.replaceAll(searchValue, newValue)` | Replaces **all** matches                | `"a-b-a".replaceAll("a","x")` | `"x-b-x"`       |
| `split()`       | Method   | `string.split(separator, limit?)`          | Splits string into array                | `"a,b,c".split(",")`          | `["a","b","c"]` |
| `trim()`        | Method   | `string.trim()`                            | Removes whitespace around               | `"  hi  ".trim()`             | `"hi"`          |
| `toUpperCase()` | Method   | `string.toUpperCase()`                     | Converts to uppercase                   | `"hi".toUpperCase()`          | `"HI"`          |
| `toLowerCase()` | Method   | `string.toLowerCase()`                     | Converts to lowercase                   | `"HI".toLowerCase()`          | `"hi"`          |
| `includes()`    | Method   | `string.includes(searchValue, start?)`     | Checks if substring exists              | `"Hello".includes("ell")`     | `true`          |
| `startsWith()`  | Method   | `string.startsWith(searchValue, start?)`   | Checks beginning of string              | `"hello".startsWith("he")`    | `true`          |
| `endsWith()`    | Method   | `string.endsWith(searchValue, length?)`    | Checks end of string                    | `"hello".endsWith("lo")`      | `true`          |
| `repeat()`      | Method   | `string.repeat(count)`                     | Repeats string n times                  | `"ha".repeat(3)`              | `"hahaha"`      |
--------------------------------------------------------------------------
| Behavior                           | `slice()` | `substring()`    |
| ---------------------------------- | --------- | ---------------- |
| Supports negative index            | ✅ Yes     | ❌ No             |
| Swaps parameters if `start > end`  | ❌ No      | ✅ Yes            |
| Commonly used for strings & arrays | ✔         | ✘ (strings only) |
| slice     -> A negative index counts from the end of the string in slice
| substring -> If you pass a negative value, it gets treated as 0

*/

// Length
function getLength(str) {
  console.log("Original String:", str);
  console.log("Length:", str.length);
}
getLength("Hello World");

// indexOf
function findIndexOf(str, target) {
  console.log("Original String:", str);
  console.log("Index:", str.indexOf(target));
}
findIndexOf("Hello World", "World");

// lastIndexOf
function findLastIndexOf(str, target) {
  console.log("Original String:", str);
  console.log("Index:", str.lastIndexOf(target));
}
findLastIndexOf("Hello World World", "World");

// slice
function getSlice(str, start, end) {
  console.log("Original String:", str);
  console.log("After slice:", str.slice(start, end));
}
getSlice("Hello World", 0, 5);

// substring
function getSubstring(str, start, end) {
  console.log("Original String:", str);
  console.log("After substring:", str.substring(start, end));
}
getSubstring("Hello World", 0, 5);

// replaceAll
function replaceString(str, target, replacement) {
  console.log("Original String:", str);
  console.log("After replace:", str.replaceAll(target, replacement));
}
replaceString("Hello World World", "World", "JavaScript");

// split
function splitString(str, separator) {
  console.log("Original String:", str);
  console.log("After split:", str.split(separator));
}
splitString("Hello World", " ");

// trim
function trimString(str) {
  console.log("Original String:", str);
  console.log("After trim:", str.trim());
}
trimString(" Hello World ");

// toUpperCase
function toUpper(str) {
  console.log("Original String:", str);
  console.log("After toUpperCase:", str.toUpperCase());
}
toUpper("Hello World");

// toLowerCase
function toLower(str) {
  console.log("Original String:", str);
  console.log("After toLowerCase:", str.toLowerCase());
}
toLower("Hello World");
