
/**
 * @param {number} n
 * @param {number} k
 * @return {string}
 */
var getPermutation = function(n, k) {
    let nums = [];
    let factorial = 1;
    let result = "";

    for (let i = 1; i <= n; i++) {
        nums.push(i);
        factorial *= i;
    }

    k--;

    for (let i = n; i >= 1; i--) {
        factorial /= i;

        let index = Math.floor(k / factorial);

        result += nums[index];

        nums.splice(index, 1);

        k %= factorial;
    }

    return result;
};
