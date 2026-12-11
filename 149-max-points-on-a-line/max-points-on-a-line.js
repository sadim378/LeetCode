
/**
 * @param {number[][]} points
 * @return {number}
 */
var maxPoints = function(points) {

    let n = points.length;

    if (n <= 2) return n;

    let answer = 0;

    for (let i = 0; i < n; i++) {

        let map = new Map();

        let same = 1;
        let maxSlope = 0;

        for (let j = i + 1; j < n; j++) {

            let dx = points[j][0] - points[i][0];
            let dy = points[j][1] - points[i][1];

            // Vertical line
            if (dx === 0) {
                dy = 1;
            }

            // Horizontal line
            else if (dy === 0) {
                dx = 1;
            }

            // Calculate GCD
            else {
                let a = Math.abs(dx);
                let b = Math.abs(dy);

                while (b !== 0) {
                    let temp = b;
                    b = a % b;
                    a = temp;
                }

                let gcd = a;

                dx /= gcd;
                dy /= gcd;
            }

            // Normalize negative slope
            if (dx < 0) {
                dx = -dx;
                dy = -dy;
            }

            let slope = dy + "/" + dx;

            let count = (map.get(slope) || 0) + 1;

            map.set(slope, count);

            maxSlope = Math.max(maxSlope, count);
        }

        answer = Math.max(answer, maxSlope + same);
    }

    return answer;
};
