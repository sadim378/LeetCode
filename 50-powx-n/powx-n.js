
/**
 * @param {number} x
 * @param {number} n
 * @return {number}
 */
var myPow = function(x, n) {
    let result = 1;
    let power = Math.abs(n);

    while (power > 0) {
        if (power % 2 === 1) {
            result = result * x;
        }

        x = x * x;
        power = Math.floor(power / 2);
    }

    if (n < 0) {
        return 1 / result;
    }

    return result;
};
