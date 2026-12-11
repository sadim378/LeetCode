
/**
 * @param {string} s
 * @param {string[]} wordDict
 * @return {string[]}
 */
var wordBreak = function(s, wordDict) {

    let wordSet = new Set(wordDict);
    let memo = new Map();

    function dfs(start) {

        // If we reached the end of the string
        if (start === s.length) {
            return [""];
        }

        // If already calculated, return saved result
        if (memo.has(start)) {
            return memo.get(start);
        }

        let result = [];

        // Try different possible words
        for (let end = start + 1; end <= s.length; end++) {

            let word = s.substring(start, end);

            // Check if word exists in dictionary
            if (wordSet.has(word)) {

                let remainingSentences = dfs(end);

                for (let sentence of remainingSentences) {

                    if (sentence === "") {
                        result.push(word);
                    } 
                    else {
                        result.push(word + " " + sentence);
                    }
                }
            }
        }

        memo.set(start, result);

        return result;
    }

    return dfs(0);
};
