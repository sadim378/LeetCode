
var countAndSay = function(n) {
    let result = "1";

    for (let i = 1; i < n; i++) {
        let newString = "";
        let count = 1;

        for (let j = 1; j <= result.length; j++) {

            if (result[j] === result[j - 1]) {
                count++;
            } 
            else {
                newString += count + result[j - 1];
                count = 1;
            }
        }

        result = newString;
    }

    return result;
};
