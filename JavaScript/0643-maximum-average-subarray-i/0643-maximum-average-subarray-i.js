/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var findMaxAverage = function(nums, k) {
let sum = 0
for(let i=0;i<k;i++){
    sum+=nums[i]
}
let maxi = sum
for(let right=k;right<nums.length;right++){
sum =sum -  nums[right-k]+nums[right]

 maxi = Math.max(maxi,sum)
}
return maxi/k
};