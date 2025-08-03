const sumOfIndicesWithMap = (arr, target) => {
  const seen = new Map();
  for (let i = 0; i < arr.length; i++) {
    const current = arr[i];
    const complement = target - current;
    if (seen.has(complement)) {
      return [seen.get(complement), i];
    }
    seen.set(current, i);
  }
  return null;
};

console.log(sumOfIndicesWithMap([2, 7, 11, 15], 17));

const sumOfIndicesTwoPointer = (arr, target) => {
  arr.sort((a, b) => a - b);
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    const sum = arr[left] + arr[right];
    if (sum === target) {
      return [left, right];
    } else if (sum < target) {
      left++; 
    } else {
      right--;
    }
  }
  return null;
};

console.log(sumOfIndicesTwoPointer([2, 7, 11, 15], 9));