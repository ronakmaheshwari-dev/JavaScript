/*
| Feature                          | `parseInt()` |
| -------------------------------- | ------------ |
| Converts string → integer        | ✔            |
| Supports bases (radix)           | ✔            |
| Stops at invalid characters      | ✔            |
| Returns `NaN` if no valid digits | ✔            |
*/
function explainParseInt(value) {
  console.log("Original Value:", value);
  let result = parseInt(value);
  console.log("After parseInt:", result);
}


// Example Usage for parseInt
explainParseInt("42");    // 42
explainParseInt("42px");  // 42   (stops parsing when it hits a non-number)
explainParseInt("abc");   // NaN  (cannot convert)
explainParseInt("10.9");   // 10   (stops at '.')
explainParseInt("   50");  // 50   (ignores leading spaces)
explainParseInt("-25");    // -25  (keeps sign)
explainParseInt("5e2");    // 5    (scientific notation ignored from 'e')
explainParseInt("");       // NaN
explainParseInt(null);     // NaN
explainParseInt(undefined);     // NaN
explainParseInt("101", 2);   // 5     (binary)  Second Argument: Radix (base)
explainParseInt("20", 8);    // 16    (octal).  Second Argument: Radix (base)
explainParseInt("1A", 16);   // 26    (hexadecimal)Second Argument: Radix (base)
explainParseInt("0xF");      // 15    If you don’t provide radix, strings starting with "0x" are treated as base-16:
explainParseInt(true);       // NaN        (true → "true")
explainParseInt(false);      // NaN
explainParseInt([]);         // NaN        ([] → "")
explainParseInt([10]);       // 10        ([10] → "10")
explainParseInt([10,20]);    // 10        ([10,20] → "10,20" → stops at ',')
explainParseInt({});         // NaN
explainParseInt("+15");   // 15
explainParseInt("-15");   // -15
explainParseInt("++15");  // NaN     (invalid)
explainParseInt("--15");  // NaN
explainParseInt("+-15");  // NaN
explainParseInt("09");  // 9
explainParseInt("08");  // 8
explainParseInt("$100");   // NaN
explainParseInt("  $20");  // NaN
explainParseInt("Infinity"); // NaN
explainParseInt("   \n\t 42") // 42
explainParseInt("9007199254740993"); // 9007199254740992  (precision lost) Works but becomes imprecise when exceeding JS integer precision:

/*
| Feature                       | `parseInt()`    | `parseFloat()` |
| ----------------------------- | --------------- | -------------- |
| Keeps decimals                | ❌ No (cuts off) | ✔ Yes          |
| Stops at invalid character    | ✔ Yes           | ✔ Yes          |
| Numeric base support (radix)  | ✔ Yes           | ❌ No           |
| Understands exponent notation | ❌ No            | ✔ Yes          |

*/

function explainParseFloat(value) {
  console.log("Original Value:", value);
  let result = parseFloat(value);
  console.log("After parseFloat:", result);
}

// Example Usage for parseFloat
explainParseFloat("3.14");
explainParseFloat("42");
explainParseFloat("42px");

explainParseInt("5e2");    // 5
explainParseFloat("5e2");  // 500
explainParseFloat("..5");      // NaN
explainParseFloat("Infinity"); // Infinity
explainParseFloat("-Infinity");// -Infinity
explainParseFloat("NaN");      // NaN

explainParseFloat("10.5");   // 10.5
explainParseFloat("3.14pi"); // 3.14   (stops at 'p')
explainParseFloat("42");     // 42     (still a valid float)
explainParseFloat("  5.99 "); // 5.99 (ignores leading/trailing spaces)
explainParseFloat("3.     ");  // 3     (fraction part missing)
explainParseFloat(".75");      // 0.75  (valid)
explainParseFloat("-.75");     // -0.75
explainParseFloat("1.2.3");    // 1.2   (stops at 2nd dot)
explainParseFloat(null);      // NaN ("null")
explainParseFloat([]);        // NaN ("" -> NaN)
explainParseFloat([123]);     // 123 ("123")


// --- Number() edge cases ---

console.log(Number("42"));          // 42
console.log(Number("  42  "));      // 42
console.log(Number("003"));         // 3

console.log(Number("42px"));        // NaN
console.log(Number("3.14abc"));     // NaN
console.log(Number("abc3.14"));     // NaN
console.log(Number("3 4"));         // NaN
console.log(Number(""));            // 0  (empty string)
console.log(Number(" "));           // 0  (whitespace trimmed)
console.log(Number("\n"));          // 0
console.log(Number("\t"));          // 0

console.log(Number("5e2"));         // 500
console.log(Number("-1.5e3"));      // -1500

console.log(Number("0xF"));         // 15  (hex)
console.log(Number("0b101"));       // 5   (binary)
console.log(Number("0o77"));        // 63  (octal)

console.log(Number("Infinity"));    // Infinity
console.log(Number("-Infinity"));   // -Infinity
console.log(Number("NaN"));         // NaN

console.log(Number(true));          // 1
console.log(Number(false));         // 0

console.log(Number(null));          // 0
console.log(Number(undefined));     // NaN

console.log(Number([]));            // 0  (empty array -> "")
console.log(Number([42]));          // 42 ([42] -> "42")
console.log(Number([1,2]));         // NaN ( "1,2" not numeric )
console.log(Number([null]));        // 0   ([null] -> "")

console.log(Number({}));            // NaN
console.log(Number({a:1}));         // NaN
console.log(Number({ valueOf(){return 10;} })); // 10

// --- Weird but valid ---
console.log(Number(" -.5 "));       // -0.5
console.log(Number(".5"));          // 0.5
console.log(Number("-0"));          // -0
console.log(Object.is(Number("-0"), -0)); // true  (negative zero check)


/*
| Feature                         | `Number()`                      | `parseInt()`            | `parseFloat()` |
| ------------------------------- | ------------------------------- | ----------------------- | -------------- |
| Converts entire input?          | ✔ yes (strict)                  | ✖ no                    | ✖ no           |
| Stops at invalid characters?    | ❌ no → returns `NaN`            | ✔ yes                   | ✔ yes          |
| Keeps decimals?                 | ✔ yes                           | ❌ no (truncates)        | ✔ yes          |
| Supports scientific notation?   | ✔ yes                           | ❌ partly (stops at `e`) | ✔ yes          |
| Radix / different bases support | ✔ via prefix (`0x`, `0b`, `0o`) | ✔ explicit radix        | ❌ no           |
| Converts booleans/null          | ✔ yes                           | ❌ no                    | ❌ no           |

| Function           | Best when you want…                                          |
| ------------------ | ------------------------------------------------------------ |
| **`Number()`**     | a *clean numeric conversion* that fails if anything is extra |
| **`parseInt()`**   | *extract an integer* from the start of a string              |
| **`parseFloat()`** | *extract a decimal* (float) from the start of a string       |
| Input               | `Number("42px")` | `parseInt("42px")` | `parseFloat("42px")` |

| ------------------- | ---------------- | ------------------ | -------------------- |
| `"42px"`            | `NaN`            | `42`               | `42`                 |
| `"3.14abc"`         | `NaN`            | `3`                | `3.14`               |
| `"5e2"`             | `500`            | `5`                | `500`                |
| `""` (empty string) | `0`              | `NaN`              | `NaN`                |
| `"Infinity"`        | `Infinity`       | `NaN`              | `Infinity`           |

*/



