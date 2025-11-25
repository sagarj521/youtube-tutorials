/*
 * 1. Object.preventExtensions()
 * 2. Object.seal()
 * 3. Object.freeze()
 */

//Object.preventExtensions()

// const person = {
//   name: "sagar",
//   age: 30,
// };

// Object.preventExtensions(person);

// person.gender = "Male";
// console.log(person);

// person.age = 40;
// console.log(person);

// delete person.name;
// console.log(person);

// 2. Object.seal()

// const car = {
//   make: "Toyata",
//   modal: "Campry",
//   year: 2020,
// };

// Object.seal(car);

// car.color = "white";
// console.log(car);

// car.year = 2021;
// console.log(car);

// delete car.year;
// console.log(car);

//3. Object.freeze()

const book = {
  title: "javascript",
};

Object.freeze(book);

book.author = "XYZ";
console.log(book);

book.title = "Advance javascript";
console.log(book);

delete book.title;
console.log(book);

/**
 * 1. Object.preventExtensions(): Prevents adding new properties to an object
 * 2. Object.seal(): Prevents adding or deleting properties, but allows modifications of exisitng properties
 * 3. Object.freeze(): Prevent adding, deleteing, or modifying properties of an object
 */
