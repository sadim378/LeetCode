
/**
 * @param {number} dividend
 * @param {number} divisor
 * @return {number}
 */
var divide = function(dividend, divisor) {
    const MAX = 2147483647;
    const MIN = -2147483648;
    const HALF_MIN = -1073741824;

    if (dividend === MIN && divisor === -1) {
        return MAX;
    }

    let negative = (dividend < 0) !== (divisor < 0);

    if (dividend > 0) dividend = -dividend;
    if (divisor > 0) divisor = -divisor;

    let quotient = 0;
    let value = divisor;
    let count = -1;

    while (value >= HALF_MIN && dividend <= value + value) {
        value += value;
        count += count;
    }

    while (true) {
        if (dividend <= value) {
            dividend -= value;
            quotient += count;
        }

        if (count === -1) {
            break;
        }

        value >>= 1;
        count >>= 1;
    }

    return negative ? quotient : -quotient;
};
