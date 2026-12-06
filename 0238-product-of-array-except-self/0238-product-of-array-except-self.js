/**
 * @param {number[]} nums
 * @return {number[]}
 */
var productExceptSelf = function(nums) {
    const prefixArr = [];
    const suffixArr = new Array(nums.length).fill(0);
    const finalArr = [];

    for (let i = 0; i < nums.length; i++) {
        if (i === 0) {
            prefixArr.push(1)
            continue
        }

        prefixArr.push(nums[i - 1] * prefixArr[i - 1])
    }

    for (let i = nums.length - 1; i >= 0; i--) {
        if (i === nums.length - 1) {
            suffixArr[i] = 1
            continue
        }

        suffixArr[i] = nums[i + 1] * suffixArr[i + 1]
    }

    for (let i = 0; i < nums.length; i++) {
        finalArr.push(prefixArr[i] * suffixArr[i])
    }

    return finalArr;
};