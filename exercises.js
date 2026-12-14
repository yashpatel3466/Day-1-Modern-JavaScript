
// Exercise 1: Declare variables using var, let and const

var name = "Yash";
let age = 21;
const college = "DDU";

console.log(name);
console.log(age);
console.log(college);


// Exercise 2: Change the value of a let variable

let city = "Morbi";

city = "Ahmedabad";

console.log(city);


// Exercise 3: Create an arrow function

const add = (a, b) => a + b;

console.log(add(10, 20));


// Exercise 4: Arrow function to find square

const square = num => num * num;

console.log(square(5));


// Exercise 5: Arrow function to check even or odd

const checkEvenOdd = num => {
    return num % 2 === 0 ? "Even" : "Odd";
};

console.log(checkEvenOdd(10));
console.log(checkEvenOdd(7));


// Exercise 6: Array destructuring

const fruits = ["Apple", "Mango", "Banana"];

const [fruit1, fruit2, fruit3] = fruits;

console.log(fruit1);
console.log(fruit2);
console.log(fruit3);


// Exercise 7: Object destructuring

const student = {
    name: "Yash",
    age: 21,
    city: "Morbi"
};

const { name: studentName, age: studentAge, city: studentCity } = student;

console.log(studentName);
console.log(studentAge);
console.log(studentCity);


// Exercise 8: Destructuring with default values

const student2 = {
    name: "Rahul",
    age: 22
};

const {
    name: student2Name,
    age: student2Age,
    city: student2City = "Ahmedabad"
} = student2;

console.log(student2Name);
console.log(student2Age);
console.log(student2City);


// Exercise 9: Swap two variables using destructuring

let a = 10;
let b = 20;

[a, b] = [b, a];

console.log(a);
console.log(b);


// Exercise 10: Copy an array using spread operator

const numbers = [10, 20, 30, 40];

const copiedNumbers = [...numbers];

console.log(copiedNumbers);


// Exercise 11: Combine two arrays using spread

const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

const combined = [...arr1, ...arr2];

console.log(combined);


// Exercise 12: Add elements using spread

const fruits2 = ["Apple", "Mango"];

const newFruits = [...fruits2, "Orange", "Banana"];

console.log(newFruits);
console.log(fruits2);


// Exercise 13: Merge two objects using spread

const student3 = {
    name: "Yash",
    age: 21
};

const education = {
    degree: "BCA",
    city: "Morbi"
};

const result = {
    ...student3,
    ...education
};

console.log(result);


// Exercise 14: Use rest operator in a function

const calculateSum = (...numbers) => {
    return numbers.reduce((total, num) => total + num, 0);
};

console.log(calculateSum(10, 20, 30));
console.log(calculateSum(5, 10, 15, 20));


// Exercise 15: Find the maximum number using rest

const findMaximum = (...numbers) => {
    return Math.max(...numbers);
};

console.log(findMaximum(10, 50, 30, 90, 20));


// Exercise 16: Use template literals

const userName = "Yash";
const userAge = 21;
const userCity = "Morbi";

const message = `My name is ${userName}, I am ${userAge} years old and I live in ${userCity}.`;

console.log(message);


// Exercise 17: Template literals with calculations

const product1 = 500;
const product2 = 300;

const total = product1 + product2;

console.log(`Total price is ₹${total}`);


// Exercise 20: Combine multiple modern JavaScript concepts

const students = [
    { name: "Yash", age: 21, marks: 85 },
    { name: "Rahul", age: 22, marks: 90 },
    { name: "Amit", age: 20, marks: 75 }
];

// Add a new student using spread

const newStudents = [
    ...students,
    { name: "Priya", age: 21, marks: 95 }
];

// Arrow function and destructuring

const displayStudents = (studentList) => {
    studentList.forEach(({ name, age, marks }) => {
        console.log(
            `Name: ${name}, Age: ${age}, Marks: ${marks}`
        );
    });
};

displayStudents(newStudents);
