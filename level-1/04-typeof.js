/*
🔎 What is typeof ?
typeof is an operator in JavaScript that is used to find the data type of a value or variable.
*/

console.log("typeof null           ->", typeof null);              // "object"
console.log("typeof NaN            ->", typeof NaN);               // "number"
console.log("typeof []             ->", typeof []);                // "object"
console.log("typeof {}             ->", typeof {});                // "object"
console.log("typeof /regex/        ->", typeof /regex/);           // "object"
console.log("typeof new Date()     ->", typeof new Date());        // "object"
console.log("typeof document.all   ->", typeof document.all);      // "undefined" (special legacy quirk)
console.log("typeof function(){}   ->", typeof function(){});      // "function"
console.log("typeof class X {}     ->", typeof class X {});        // "function"
console.log("typeof BigInt(1)      ->", typeof BigInt(1));         // "bigint"
console.log("typeof Symbol()       ->", typeof Symbol());          // "symbol"
let a;
console.log("typeof a (declared)   ->", typeof a);                 // "undefined"
console.log("typeof b (not declared)->", typeof b);                // "undefined" (no ReferenceError!)
console.log('typeof ""              ->', typeof "");               // "string"
console.log("typeof Infinity       ->", typeof Infinity);          // "number"
console.log("typeof -Infinity      ->", typeof -Infinity);         // "number"
console.log("typeof new String('x')->", typeof new String("x"));   // "object" (wrapper object)
console.log("typeof new Number(5)  ->", typeof new Number(5));     // "object" (wrapper object)
console.log("typeof typeof 5       ->", typeof typeof 5);          // "string" (typeof always returns a string)
console.log("typeof arguments      ->", typeof arguments);         // "object" (in functions)
