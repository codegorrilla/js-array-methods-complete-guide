//Summing numbers
const numbers = [1, 2, 3, 4, 5];

const sum = numbers.reduce((acc, currVal) => {
	return acc + currVal;
}, 0); //starting with an initial accumulator value of 0

console.log(sum);

//flattening an array of arrays
const nestedArray = [
	[1, 2],
	[3, 4],
	[5, 6],
];

const flatArray = nestedArray.reduce((acc, currArray) => {
	return acc.concat(currArray);
});

console.log(flatArray);

//grouping objects by a property
const students = [
	{ name: 'Alice', subject: 'Math' },
	{ name: 'Bob', subject: 'Science' },
	{ name: 'Charlie', subject: 'Math' },
	{ name: 'David', subject: 'Science' },
];

const groupedBySubject = students.reduce((acc, student) => {
	const subject = student.subject;

	if (!acc[subject]) {
		acc[subject] = [];
	}

	acc[subject].push(student);

	return acc;
}, {});

console.log(groupedBySubject);

//counting occurrences of elements
const fruits = ['apple', 'banana', 'apple', 'orange', 'banana', 'grape'];

const fruitCounts = fruits.reduce((acc, fruit) => {
	acc[fruit] = (acc[fruit] || 0) + 1;
	return acc;
}, {}); //starting with an empty object

console.log(fruitCounts);
