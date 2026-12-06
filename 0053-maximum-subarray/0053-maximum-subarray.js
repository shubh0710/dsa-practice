/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSubArray = function(nums) {
    let currentSum;
    let maxSum;

    for (let i = 0; i < nums.length; i++) {
        if (i === 0) {
            currentSum = nums[i];
            maxSum = nums[i];
            continue
        }

        if (nums[i] + currentSum < nums[i]) {
            currentSum = nums[i];
        } else {
            currentSum += nums[i];
        }

        if (currentSum > maxSum) {
            maxSum = currentSum
        }
    }

    return maxSum;
};