//A-Part 1: Coding Questions (7.5 Grade):

// 1- Convert the string "123" to a number and add 7.
x = Number("123");
console.log(x);
y = x + 7;
console.log(y);

// ************************************************
// 2- Check if the given variable is falsy and return "Invalid" if it is.
function checkVaariable(valid) {
  if (!valid) {
    return "Invalid";
  }
  return valid;
}
console.log(checkVaariable(0));

// ************************************************
// 3- Use for loop to print all numbers between 1 and 10, skipping even numbers using continue.
for (let i = 1; i <= 10; i++) {
  if (i % 2 !== 0) {
    console.log(i);
  }
}

// ************************************************
// 4- Create an array of numbers and return only the even numbers using filter method.
const numbers = [1, 2, 3, 4, 5];

const evenNumbers = numbers.filter((number) => number % 2 === 0);

console.log(evenNumbers);

// ************************************************
// 5- Use the spread operator to merge two arrays, then return the merged array.
const array1 = [1, 2, 3];
const array2 = [4, 5, 6];

const mergedArray = [...array1, ...array2];

console.log(mergedArray);

// ************************************************
// 6- Use a switch statement to return the day of the week given a number (1 = Sunday …., 7 = Saturday).
function dayOfWeek(dayNumber) {
  const days = {
    1: "Sunday",
    2: "Monday",
    3: "Tuesday",
    4: "Wednesday",
    5: "Thursday",
    6: "Friday",
    7: "Saturday",
  };

  return days[dayNumber] || "Invalid day number. Please enter a number between 1 and 7.";
}

console.log(dayOfWeek(2));

// ************************************************
// 7- Create an array of strings and return their lengths using map method.
const strings = ["a", "ab", "abc"];

const lengths = strings.map((string) => string.length);

console.log(lengths);

// ************************************************
// 8- Write a function that checks if a number is divisible by 3 and 5.
function checkDivisibility(num) {
  if (num % 3 === 0 && num % 5 === 0) {
    return "Divisible by both";
  } else if (num % 3 === 0) {
    return "Divisible by 3 only";
  } else if (num % 5 === 0) {
    return "Divisible by 5 only";
  } else {
    return "Not divisible by either";
  }
}
console.log(checkDivisibility(15));
console.log(checkDivisibility(9));
console.log(checkDivisibility(10));
console.log(checkDivisibility(7));

// ************************************************
// 9- Write a function using arrow syntax to return the square of a number.
const square = (num) => num * num;

console.log(square(5)); // Output: 25
console.log(square(3)); // Output: 9

// ************************************************
//10- Write a function that destructures an object to extract values and returns a formatted string.
function formatPersonInfo(person) {
  const { name, age } = person;

  return `${name} is ${age} years old`;
}

const person = { name: "John", age: 25 };
console.log(formatPersonInfo(person));

// ************************************************
//11- Write a function that accepts multiple parameters (two or more) and returns their sum.
function sumMultiple(...args) {
  let sum = 0;
  for (let num of args) {
    sum += num;
  }
  return sum;
}
console.log(sumMultiple(1, 2, 3, 4, 5));

// ************************************************
//12- Write a function that returns a promise which resolves after 3 seconds with a 'Success' message.
async function delaySuccess() {
  await new Promise((resolve) => setTimeout(resolve, 3000));
  return "Success";
}

delaySuccess().then((message) => console.log(message));

// ************************************************
//13- Write a function to find the largest number in an array.
function findLargestNumber(arr) {
  let max = arr[0];
  for (let num of arr) {
    if (num > max) {
      max = num;
    }
  }
  return max;
}
const numberss = [1, 3, 7, 2, 4];
console.log(findLargestNumber(numberss));
console.log(findLargestNumber([10, 5, 20, 15]));

// ************************************************
//14- Write a function that takes an object and returns an array containing only its keys.
function getObjectKeys(obj) {
  return Object.keys(obj);
}
const persons = { name: "John", age: 30 };
const keys = getObjectKeys(persons);
console.log(keys);

// ************************************************
//15- Write a function that splits a string into an array of words based on spaces.
function splitIntoWords(str) {
  return str.split(" ");
}
const sentence = "The quick brown fox";
const words = splitIntoWords(sentence);
console.log(words);
// ***************************************************************************************************************************************
//B. Part 2: Essay Questions (2.5 Grade):

// 1.What is the difference between forEach and for...of? When would you use each? (0.5 Grade)

// Both forEach and for...of are used to iterate over collections in JavaScript, but they have important differences:

//          ===== forEach =>
// == Works with : Arrays, Maps, Sets
// == Early termination :Cannot break or return early
// == Async/Await : Doesn't handle async well
// == Performance : Slightly slower due to callback overhead
// ==== Use forEach when:
//1- You need the index (it's provided as second parameter)
//2- Working with arrays exclusively and want a functional approach
//3- You don't need to break early from the loop

//                ====== for...of =>
// == Works with : Any iterable (Arrays, Strings, Maps, Sets, NodeLists, etc.)
// == Early termination : Can use break, continue, return
// == Async/Await : Works well with async/await
// == Performance : Faster in most cases
//==== Use for...of when:
//1- You need to break or continue
//2- Working with async/await
//3- Iterating over any iterable (not just arrays)
//4- When performance matters (for large datasets)

// ************************************************
// 2.What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples. (0.5 Grade)

//                      Hoisting Overview
// Hoisting is JavaScript's behavior of moving declarations to the top of their scope during compilation. Only declarations are hoisted, not initializations.
//                      Temporal Dead Zone (TDZ)
//   The TDZ is the period between entering a scope and the actual declaration/initialization where the variable exists but cannot be accessed.

// ************************************************
// 3.What are the main differences between == and ===? (0.5 Grade)
//   ==   	Loose Equality =>	Value equality after type coercion
//   ===	  Strict Equality =>	Value equality without type coercion
//              (Coercion Rules Summary)
//       When using ==, JavaScript follows these rules:
//1- If types are same: Compare directly (like ===)
//2- null and undefined: null == undefined is true
//3- String ↔ Number: Convert string to number
//4- Boolean ↔ Any: Convert boolean to number (true→1, false→0)
//5- Object ↔ Primitive: Call object's valueOf() or toString()
//6- Other combinations: Return false

// ************************************************
// 4.Explain how try-catch works and why it is important in async operations. (0.5 Grade)
try {
  // Code that might throw an error
  riskyOperation();
} catch (error) {
  // Handle the error
  console.error("Caught error:", error.message);
} finally {
  // Always executes (cleanup code)
  console.log("Cleanup");
}
//1- Always use try-catch with async/await for readable error handling
//2- Never leave promises unhandled - use .catch() or try-catch
//3- Use finally for cleanup (closing files, DB connections, etc.)
//4- Create specific error types for different failure scenarios
//5- Log errors appropriately - development vs production
//6- Provide user-friendly messages while logging technical details internally
//7- Consider retry logic for transient failures (network, timeouts)
//8- Set up global handlers for uncaught exceptions and rejections

// *****************************************************************
// 5.What’s the difference between type conversion and coercion? Provide examples of each. (0.5 Grade)

//          ===== Type Conversion =>
// == Definition : Explicit, intentional type change
// == Control :Developer controls it
// == Clarity : Explicit in code
// == Examples : Number(), String(), Boolean()

//                ====== Type Coercion =>
// == Definition : Implicit, automatic type change
// == Control : JavaScript engine controls it
// == Clarity : Hidden in operations
// == Examples : ==, + with mixed types, template literals
