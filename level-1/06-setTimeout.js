/*
    setTimeout(callback, delay, arg1, arg2, ...);
    setInterval(callback, delay, arg1, arg2, ...);
*/

function greet(name, age) {
  console.log(`Hello ${name}, age ${age}`);
}
setTimeout(greet, 2000, "Alice", 25); // Output after 2 seconds: Hello Alice, age 25

setTimeout(() => greet("Alice", 25), 2000);

