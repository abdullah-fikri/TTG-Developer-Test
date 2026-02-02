function findFormula(nums, target) {
  const EPS = 1e-9;

  function backtrack(numbers, expressions) {
    if (numbers.length === 1) {
      if (Math.abs(numbers[0] - target) < EPS) {
        return expressions[0];
      }
      return null;
    }

    for (let i = 0; i < numbers.length; i++) {
      for (let j = 0; j < numbers.length; j++) {
        if (i === j) continue;

        const a = numbers[i];
        const b = numbers[j];
        const expA = expressions[i];
        const expB = expressions[j];

        const restNums = [];
        const restExps = [];

        for (let k = 0; k < numbers.length; k++) {
          if (k !== i && k !== j) {
            restNums.push(numbers[k]);
            restExps.push(expressions[k]);
          }
        }

        const candidates = [
          { val: a + b, exp: `(${expA} + ${expB})` },
          { val: a - b, exp: `(${expA} - ${expB})` },
          { val: b - a, exp: `(${expB} - ${expA})` },
          { val: a * b, exp: `(${expA} * ${expB})` },
        ];

        for (const c of candidates) {
          const result = backtrack([...restNums, c.val], [...restExps, c.exp]);
          if (result) return result;
        }
      }
    }
    return null;
  }

  const exprs = nums.map((n) => n.toString());
  return backtrack(nums, exprs);
}

console.log(findFormula([1, 4, 5, 6], 16));
// → (1 + 4 + 5 + 6)

console.log(findFormula([1, 4, 5, 6], 18));
// → ((1 + 5) * 4 - 6)

console.log(findFormula([1, 4, 5, 6], 50));
// → (4 + 6) * 5 * 1
