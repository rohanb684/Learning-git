//Given an integer array move all the zeroes to the end
// const arr = [0, 2, 5, 0, 0, 7, 1, 5, 0];

// function moveZeros(arr) {
//   let left = 0;

//   for (let right = 1; right < arr.length; right++) {
//     if (arr[left] == 0 && arr[right] !== 0) {
//       [arr[left], arr[right]] = [arr[right], arr[left]];
//       left++;
//     }
//   }
// }

// moveZeros(arr);
// console.log("//Move zeros");
// console.log(arr);
// console.log("/END--***//");
//**********----------------END-------------------------*******

//Given a sorted array, find two numbers that add up to a specific target
// const arr = [1, 2, 3, 4, 5, 6, 7];
// const target = 3;

// function FindNumbers(arr) {
//   let left = 0;
//   let right = arr.length - 1;

//   while (left < right) {
//     let currentSum = arr[left] + arr[right];
//     if (currentSum === target) {
//       return [arr[left], arr[right]];
//     } else if (currentSum < target) {
//       left++;
//     } else {
//       right--;
//     }
//   }
//   return [-1, -1];
// }
// console.log(FindNumbers(arr));

//**********----------------END-------------------------*******
//Formula to find max area. = min(height[left], height[right]) * (left - right)

// Container With Most Water: Find two lines that can trap the most water between them, given an array of non-negative integers representing heights.
// const arr = [1, 8, 6, 2, 5, 4, 8, 3, 7];

// function FindMostWater(c) {
//   let max_area = -1;
//   let left = 0;
//   let right = c.length - 1;

//   while (left < right) {
//     const currentArea = Math.min(c[left], c[right]) * Math.abs(left - right);
//     max_area = max_area < currentArea ? currentArea : max_area;
//     if (c[left] < c[right]) {
//       left++;
//     } else {
//       right--;
//     }

//     console.log(max_area);
//   }

//   return max_area;
// }

// console.log("//Container with most water");
// console.log(FindMostWater(arr));
// console.log("/END--***//");

//**********----------------END-------------------------*******

//Check Palindrome
