
/**
 * @param {string} s
 * @param {string[]} wordDict
 * @return {boolean}
 */
var wordBreak = function(s, wordDict) {
    let wordSet = new Set(wordDict);
    let n = s.length;

    let dp = Array(n + 1).fill(false);
    dp[0] = true;

    let maxLen = 0;

    for (let word of wordDict) {
        maxLen = Math.max(maxLen, word.length);
    }

    for (let i = 1; i <= n; i++) {
        for (let j = Math.max(0, i - maxLen); j < i; j++) {

            if (dp[j] && wordSet.has(s.substring(j, i))) {
                dp[i] = true;
                break;
            }
        }
    }

    return dp[n];
};
