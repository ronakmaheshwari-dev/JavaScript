//  setInterval Syntax Breakdown

let count = 1;
const id = setInterval(() => {
  console.log("Tick:", count++);
  if (count > 5) clearInterval(id);
}, 1000);

/*
| Timer         | Stop using          |
| ------------- | ------------------- |
| `setTimeout`  | `clearTimeout(id)`  |
| `setInterval` | `clearInterval(id)` |

| Feature                           | `setTimeout`          | `setInterval` |
| --------------------------------- | --------------------- | ------------- |
| Runs once                         | ✔                     | ✘             |
| Runs repeatedly                   | ✘                     | ✔             |
| Can cause overlap                 | No                    | Yes           |
| Better for precise repeated tasks | Often yes (recursive) | Sometimes     |

*/