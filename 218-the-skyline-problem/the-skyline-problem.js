
/**
 * @param {number[][]} buildings
 * @return {number[][]}
 */
var getSkyline = function(buildings) {
    let result = [];
    let heap = [];
    let points = new Set();

    for (let [left, right, height] of buildings) {
        points.add(left);
        points.add(right);
    }

    let xs = [...points].sort((a, b) => a - b);

    function push(building) {
        heap.push(building);
        let i = heap.length - 1;

        while (i > 0) {
            let parent = Math.floor((i - 1) / 2);

            if (heap[parent][0] >= heap[i][0]) break;

            [heap[parent], heap[i]] = [heap[i], heap[parent]];
            i = parent;
        }
    }

    function pop() {
        let last = heap.pop();

        if (heap.length === 0) return;

        heap[0] = last;
        let i = 0;

        while (true) {
            let left = 2 * i + 1;
            let right = 2 * i + 2;
            let largest = i;

            if (left < heap.length &&
                heap[left][0] > heap[largest][0]) {
                largest = left;
            }

            if (right < heap.length &&
                heap[right][0] > heap[largest][0]) {
                largest = right;
            }

            if (largest === i) break;

            [heap[i], heap[largest]] = [heap[largest], heap[i]];
            i = largest;
        }
    }

    let i = 0;
    let prevHeight = 0;

    for (let x of xs) {

        while (i < buildings.length && buildings[i][0] <= x) {
            let [left, right, height] = buildings[i];

            push([height, right]);
            i++;
        }

        while (heap.length && heap[0][1] <= x) {
            pop();
        }

        let currentHeight = heap.length ? heap[0][0] : 0;

        if (currentHeight !== prevHeight) {
            result.push([x, currentHeight]);
            prevHeight = currentHeight;
        }
    }

    return result;
};
