/**
 * @param {number[]} nums
 * @return {number}
 */
var longestConsecutive = function(nums) {
    const numsSet = new Set(nums);
    let sequence = 0;
    let iterator = 0;
    let output = 0;

    for (const num of numsSet) {
        if (numsSet.has(num - 1)) {
            continue
        }

        if (!numsSet.has(num - 1)) {
            while (numsSet.has(num + iterator)) {
                sequence += 1;
                iterator += 1;
            }
        }

        if (sequence > output) {
            output = sequence
        }

        sequence = 0;
        iterator = 0;
    }

    return output;
};