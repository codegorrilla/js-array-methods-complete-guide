### JS array reduce method

The Javascript reduce() method is a powerful array method used to accumulate or "reduce" the elements of an array into a single value, based on a provided callback function. This single value can be a number, a string, an object, or even another array.

### How it works
The reduce() method iterates through each element of an array, applying a callback function that takes an accumulator and the current element. The accumulator holds the value from the previous iteration, starting with an optional initial value. The callback's return value becomes the new accumulator, and the final accumulator value is the result returned by reduce(). 

### Syntax
```js
array.reduce(callback(accumulator, currentValue, currentIndex, array), initialValue)
```
#### Parameters
<li>callback (required): A function applied to each element, receiving the accumulator, currentValue, and optionally currentIndex and the original array.</li>
<li>initialValue (optional): A value to initialize the accumulator. If omitted, the first array element is used as the initial accumulator, and the iteration starts from the second element. </li>

#### Return value
The method returns the single accumulated value. 

---

### Usage

#### 01. Summing numbers
#### 02. Flattening an array of arrays
#### 03. Grouping objects by a property
#### 04. Counting occurrences of elements

---

These examples highlight the versatility of the reduce() method in JavaScript for transforming and manipulating array data. Remember to choose the most appropriate method for each task, considering reduce()'s potential for increased code complexity compared to more specialized methods like map() or filter(). 
