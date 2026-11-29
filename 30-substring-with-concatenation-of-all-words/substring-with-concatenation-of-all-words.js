
/**
 * @param {string} s
 * @param {string[]} words
 * @return {number[]}
 */
var findSubstring = function(s, words) {
    let result = [];
    let wordLen = words[0].length;
    let wordCount = words.length;
    let totalLen = wordLen * wordCount;

    if (totalLen > s.length) {
        return result;
    }

    let wordMap = new Map();

    for (let word of words) {
        wordMap.set(word, (wordMap.get(word) || 0) + 1);
    }

    for (let i = 0; i < wordLen; i++) {
        let left = i;
        let count = 0;
        let windowMap = new Map();

        for (let right = i; right + wordLen <= s.length; right += wordLen) {
            let word = s.substring(right, right + wordLen);

            if (wordMap.has(word)) {
                windowMap.set(word, (windowMap.get(word) || 0) + 1);
                count++;

                while (windowMap.get(word) > wordMap.get(word)) {
                    let leftWord = s.substring(left, left + wordLen);

                    windowMap.set(leftWord, windowMap.get(leftWord) - 1);

                    left += wordLen;
                    count--;
                }

                if (count === wordCount) {
                    result.push(left);
                }
            } else {
                windowMap.clear();
                count = 0;
                left = right + wordLen;
            }
        }
    }

    return result;
};
