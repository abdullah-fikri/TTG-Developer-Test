function findMissingNumber(arr) {
  const n = arr.length + 1;

  const min = Math.min(...arr);
  const max = Math.max(...arr);

  const expectedSum = (n * (min + max)) / 2;

  const actualSum = arr.reduce((sum, num) => sum + num, 0);

  return expectedSum - actualSum;
}

console.log(findMissingNumber([3, 0, 2, 4]));
// 1

console.log(findMissingNumber([3106, 3102, 3104, 3105, 3107]));
// 3103
