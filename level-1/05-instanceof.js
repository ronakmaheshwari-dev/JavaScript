class Animal {}
class Dog extends Animal {}

const d = new Dog();

console.log(d instanceof Dog);     // true
console.log(d instanceof Animal);  // true
console.log(d instanceof Object);  // true
console.log(d instanceof Array);   // false

// Assuming iframe.contentWindow.Array is a different global Array
const arr = new iframe.contentWindow.Array();
console.log(arr instanceof Array); // ❌ false
console.log(null instanceof Object);      // false
console.log(undefined instanceof Object); // false
console.log("hello" instanceof String); // false
console.log(5 instanceof Number);       // false
console.log(new String("hello") instanceof String); // true

class Anything {
  static [Symbol.hasInstance]() { return true; }
}
console.log(123 instanceof Anything); // true (!!)
