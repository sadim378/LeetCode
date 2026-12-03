
/**
 * @param {character[][]} board
 * @return {void} Do not return anything, modify board in-place instead.
 */
var solve = function(board) {
    let m = board.length;
    let n = board[0].length;

    function dfs(row, col) {
        let stack = [[row, col]];
        board[row][col] = "#";

        while (stack.length > 0) {
            let [r, c] = stack.pop();

            let directions = [
                [r + 1, c],
                [r - 1, c],
                [r, c + 1],
                [r, c - 1]
            ];

            for (let [nr, nc] of directions) {
                if (
                    nr >= 0 && nr < m &&
                    nc >= 0 && nc < n &&
                    board[nr][nc] === "O"
                ) {
                    board[nr][nc] = "#";
                    stack.push([nr, nc]);
                }
            }
        }
    }

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (
                (i === 0 || i === m - 1 ||
                 j === 0 || j === n - 1) &&
                board[i][j] === "O"
            ) {
                dfs(i, j);
            }
        }
    }

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (board[i][j] === "O") {
                board[i][j] = "X";
            } else if (board[i][j] === "#") {
                board[i][j] = "O";
            }
        }
    }
};
