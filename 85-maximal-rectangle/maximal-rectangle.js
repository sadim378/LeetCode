
/**
 * @param {character[][]} matrix
 * @return {number}
 */
var maximalRectangle = function(matrix) {
    let rows = matrix.length;
    let cols = matrix[0].length;

    let heights = Array(cols).fill(0);
    let maxArea = 0;

    for (let i = 0; i < rows; i++) {

        for (let j = 0; j < cols; j++) {
            if (matrix[i][j] === "1") {
                heights[j]++;
            } else {
                heights[j] = 0;
            }
        }

        let stack = [];

        for (let j = 0; j <= cols; j++) {
            let currentHeight = j === cols ? 0 : heights[j];

            while (
                stack.length > 0 &&
                heights[stack[stack.length - 1]] > currentHeight
            ) {
                let height = heights[stack.pop()];

                let width = stack.length === 0
                    ? j
                    : j - stack[stack.length - 1] - 1;

                let area = height * width;
                maxArea = Math.max(maxArea, area);
            }

            stack.push(j);
        }
    }

    return maxArea;
};
