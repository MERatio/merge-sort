'use strict';

function merge(arr1, arr2) {
  let i = 0;
  let j = 0;
  const mergedArr = [];

  while (i !== arr1.length && j !== arr2.length) {
    if (arr1[i] <= arr2[j]) {
      mergedArr.push(arr1[i]);
      i++;
    } else {
      mergedArr.push(arr2[j]);
      j++;
    }
  }

  // Add the remaining elements.
  mergedArr.push(...arr1.slice(i));
  mergedArr.push(...arr2.slice(j));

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
