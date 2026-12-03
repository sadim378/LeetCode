
/**
 * @param {number[]} gas
 * @param {number[]} cost
 * @return {number}
 */
var canCompleteCircuit = function(gas, cost) {
    let totalGas = 0;
    let tank = 0;
    let start = 0;

    for (let i = 0; i < gas.length; i++) {
        let remaining = gas[i] - cost[i];

        totalGas += remaining;
        tank += remaining;

        if (tank < 0) {
            start = i + 1;
            tank = 0;
        }
    }

    if (totalGas < 0) {
        return -1;
    }

    return start;
};
