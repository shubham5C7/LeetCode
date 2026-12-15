/**
 * @param {number[]} arr
 * @param {number} k
 * @param {number} threshold
 * @return {number}
 */
var numOfSubarrays = function(arr, k, threshold) {
    let cnt=0,sum = 0;
    for(let i=0;i<k;i++){
        sum+=arr[i]
    }

    let maxSum =Math.floor(sum/k)
         if(maxSum >= threshold){
            cnt++
         }
    for(let i=k;i<arr.length;i++){
         sum+=arr[i]
         sum-=arr[i-k]
         if(sum/k>=threshold){
            cnt++
         }
    }
    return cnt
};