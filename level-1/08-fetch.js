/*
🌐 What is fetch()?
fetch() is used to request resources such as:
APIs (https://api.example.com/users)
JSON data
text, images, files
server endpoints
It returns a Promise, which resolves to a Response object.

fetch(url, options)
  .then(response => {
    // response object
  })
  .catch(error => {
    // network errors
  });
*/

  /*
| Parameter | Type   | Required | Description                                    |
| --------- | ------ | -------- | ---------------------------------------------- |
| `url`     | String | ✔        | The resource you want to fetch                 |
| `options` | Object | ✘        | Additional settings like method, headers, body |

  */

fetch("https://jsonplaceholder.typicode.com/posts/1")
  .then(response => response.json()) // convert response to JSON
  .then(data => console.log(data))
  .catch(error => console.log("Error:", error));