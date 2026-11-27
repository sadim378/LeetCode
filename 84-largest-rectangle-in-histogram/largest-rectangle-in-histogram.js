
/**
 * @param {number[]} heights
 * @return {number}
 */
var largestRectangleArea = function(heights) {
    let stack = [];
    let maxArea = 0;
    let n = heights.length;

    for (let i = 0; i <= n; i++) {
        let currentHeight = i === n ? 0 : heights[i];

        while (
            stack.length > 0 &&
            heights[stack[stack.length - 1]] > currentHeight
        ) {
            let height = heights[stack.pop()];

            let width = stack.length === 0
                ? i
                : i - stack[stack.length - 1] - 1;

            let area = height * width;

            maxArea = Math.max(maxArea, area);
        }

        stack.push(i);
    }

    return maxArea;
};
