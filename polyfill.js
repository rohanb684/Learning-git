//Map pollyfills;
// const myArray = [1, 2, 3, 4, 5];

// Array.prototype.myMap = function (cb) {
//   const resultArray = [];
//   if (typeof cb !== "function") {
//     throw Error(`${cb} is not a function`);
//   }
//   for (let i = 0; i < this.length; i++) {
//     resultArray.push(cb(this[i], i, this));
//   }

//   return resultArray;
// };

// const newArray = myArray.myMap((item) => item * 1);
// console.log(newArray);

//filter polyfills
const myArray = [1, 2, 3, 4, 5];

Array.prototype.myFilter = function (cb) {
  const result = [];
  if (typeof cb !== "function") {
    throw new Error("not a function");
  }
  for (let i = 0; i < this.length; i++) {
    const functionResult = cb.call(this[i], i, this);
    if (!functionResult) {
      result.push(functionResult);
    }
  }
  return result;
};
