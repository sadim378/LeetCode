
/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumGap = function(nums) {
    let n = nums.length;

    if (n < 2) return 0;

    let min = Math.min(...nums);
    let max = Math.max(...nums);

    if (min === max) return 0;

    let bucketSize = Math.ceil((max - min) / (n - 1));
    let bucketCount = Math.floor((max - min) / bucketSize) + 1;

    let bucketMin = new Array(bucketCount).fill(Infinity);
    let bucketMax = new Array(bucketCount).fill(-Infinity);

    for (let num of nums) {
        let index = Math.floor((num - min) / bucketSize);

        bucketMin[index] = Math.min(bucketMin[index], num);
        bucketMax[index] = Math.max(bucketMax[index], num);
    }

    let result = 0;
    let prevMax = min;

    for (let i = 0; i < bucketCount; i++) {
        if (bucketMin[i] === Infinity) continue;

        result = Math.max(result, bucketMin[i] - prevMax);

        prevMax = bucketMax[i];
    }

    return result;
};
