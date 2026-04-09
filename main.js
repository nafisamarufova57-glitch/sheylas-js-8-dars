// // 1
// const students = [
//   { name: "Quincy", percent: 96 },
//   { name: "Jason", percent: 84 },
//   { name: "Alexis", percent: 100 },
//   { name: "Sam", percent: 65 },
//   { name: "Katie", percent: 90 },
//   { name: "Anna", percent: 75 },
// ];

// function addGrade(students) {
//   return students.map((s) => {
//     let grade =
//       s.percent >= 85 ? 5 : s.percent >= 70 ? 4 : s.percent >= 60 ? 3 : 2;

//     return { ...s, grade };
//   });
// }

// function getNamesByGrade(students, grade) {
//   return students.filter((s) => s.grade === grade).map((s) => s.name);
// }

// const gradedStudents = addGrade(students);
// console.log(gradedStudents);
// console.log(getNamesByGrade(gradedStudents, 5));

// // 2
// const animals = [
//   "dog",
//   "chicken",
//   "cat",
//   "dog",
//   "chicken",
//   "chicken",
//   "rabbit",
// ];

// const countAnimals = animals.reduce((acc, item) => {
//   acc[item] = (acc[item] || 0) + 1;
//   return acc;
// }, {});
// console.log(countAnimals);

// // 3
// const nums = [1, 2, 3, 4, 5];
// const squares = nums.map((n) => n * n);
// console.log(squares);

// // 4
// const arr = [1, -4, 12, 0, -3, 29, -150];
// const sumPositive = arr.filter((n) => n > 0).reduce((a, b) => a + b, 0);
// console.log(sumPositive);

// // 5
// const str = "George Raymond Richard Martin";
// const initials = str
//   .split(" ")
//   .map((w) => w[0])
//   .join("");
// console.log(initials);

// // 6
// const people = [
//   { name: "John", age: 13 },
//   { name: "Mark", age: 56 },
//   { name: "Rachel", age: 45 },
//   { name: "Nate", age: 67 },
//   { name: "Jeniffer", age: 65 },
// ];

// const sortedAges = [...people].sort((a, b) => a.age - b.age);
// const ageDiff = sortedAges[sortedAges.length - 1].age - sortedAges[0].age;
// console.log(ageDiff);

// // 7
// const numbers = [1, 2, 3, 4, 5, 6, 7, 8];
// const evens = numbers.filter((n) => n % 2 === 0);
// const odds = numbers.filter((n) => n % 2 !== 0);
// console.log(evens, odds);

// // 8
// const arr2 = [1, 2, 2, 3, 4, 4, 5];
// const unique = arr2.reduce((acc, item) => {
//   if (!acc.includes(item)) acc.push(item);
//   return acc;
// }, []);
// console.log(unique);

// // 9
// const products = [
//   { id: 1, name: "A", price: 100, rating: 4.5, discount: 10 },
//   { id: 2, name: "B", price: 200, rating: 3.8, discount: 5 },
//   { id: 3, name: "C", price: 150, rating: 4.9, discount: 20 },
// ];

// console.log([...products].sort((a, b) => a.id - b.id));
// console.log([...products].sort((a, b) => a.name.localeCompare(b.name)));
// console.log([...products].sort((a, b) => a.price - b.price));
// console.log([...products].sort((a, b) => b.rating - a.rating));
// console.log([...products].sort((a, b) => b.discount - a.discount));

// // 10
// const topProduct = [...products].sort((a, b) => b.rating - a.rating)[0];
// console.log(topProduct);
