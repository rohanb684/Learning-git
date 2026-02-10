// Given an array of objects, sort them based on their ages.
const ageObjAr = [
  { name: "A", age: 43 },
  { name: "B", age: 27 },
];

const sortedAgeArray = ageObjAr.sort((a, b) => a.age - b.age);
console.log(sortedAgeArray);

//Flatten Array with n depth control without .flat() method
const nestedArray = [1, 2, 3, [4, 5, 6], [7, 8, [9, 10, 11], 12], 13, 14];

const deepCopyarray = structuredClone(nestedArray);
console.log(deepCopyarray);

function flattenArr(arr, n) {
  if (n === 0) {
    return arr.slice();
  }

  let result = [];

  arr.forEach((num) => {
    if (Array.isArray(num)) {
      const nested = flattenArr(num, n - 1);
      result.push(...nested);
    } else {
      result.push(num);
    }
  });
  return result;
}

// console.log(flattenArr(nestedArray, 1));

//Output
// [
//   [6, 3, 0],
//   [7, 4, 1],
//   [8, 5, 2],
// ];

let m = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
];

// for (let i = 0; i < m.length; i++) {
//   for (let j = 0; j < i; j++) {
//     [m[i][j], m[j][i]] = [m[j][i], m[i][j]];
//   }
// }
// for (let i = 0; i < m.length; i++) {
//   m[i].reverse();
// }

// const result = m[0].map((_, index) => m.map((item) => item[index]).reverse());
// console.log(result);
console.log(Math.sqrt(-1));
console.log(Number("2"));
console.log(Math.sqrt(1));

//Find vowels in the string
const str = "Hello I am Rohan Singh";
const vowArr = ["a", "e", "i", "o", "u"];

function findVow(vString) {
  let count = 0;
  vString
    .toLowerCase()
    .split("")
    .forEach((char) => {
      vowArr.includes(char) && count++;
    });
  return count;
}
console.log(`Count of vowels:  ${findVow(str)}`);

console.log(JSON.parse(JSON.stringify("JS")) === "JS");
