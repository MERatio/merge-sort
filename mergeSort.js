'use strict';

function merge(arr1, arr2) {
  const mergedArr = [];

  while (arr1.length && arr2.length) {
    if (arr1[0] <= arr2[0]) {
      mergedArr.push(arr1.shift());
    } else {
      mergedArr.push(arr2.shift());
    }
  }

  // Add the remaining elements.
  mergedArr.push(...arr1.slice());
  mergedArr.push(...arr2.slice());

  return mergedArr;
}

function mergeSort(arr) {
  if ([0, 1].includes(arr.length)) {
    return arr;
  }

  const middleIndex = Math.floor(arr.length / 2);
  const leftHalf = arr.slice(0, middleIndex);
  const rightHalf = arr.slice(middleIndex);
  const mergedLeft = mergeSort(leftHalf);
  const mergedRight = mergeSort(rightHalf);
  return merge(mergedLeft, mergedRight);
}

console.log(mergeSort([]));
console.log(mergeSort([73]));
console.log(mergeSort([1, 2, 3, 4, 5]));
console.log(mergeSort([3, 2, 1, 13, 8, 5, 0, 1]));
console.log(mergeSort([105, 79, 100, 110]));
