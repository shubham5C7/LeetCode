/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var findMedianSortedArrays = function(nums1, nums2) {
    /*   
    We divide both arrays into two parts:
- Left partition
- Right partition

Both partitions should contain approximately half the total elements(The left and right sides should have almost the same number of elements.)
    
 Every element on the left must be less than or equal to every element on the right.   
    */

    if(nums2.length < nums1.length){
        return findMedianSortedArrays(nums2,nums1)
    }

    let m = nums1.length
    let n=nums2.length


    let low=0,high=m


    while(low<=high){
        // divide both arrays in to equal left and right
        let i = Math.floor((low+high)/2)
        let j =Math.floor((m+n+1)/2)-i


         // 2. Get boundary elements
         let a = i===0 ?-Infinity : nums1[i-1]
         let b = i===m?Infinity : nums1[i]
         let c = j===0 ?-Infinity : nums2[j-1]
         let d = j===n ?Infinity : nums2[j]


         if(a<=d && c<=b){  // both arrays are already sorted
            //     // Odd number of elements
            if((m+n)%2===1){
                return Math.max(a,c)
            }
             // Even number of elements
             return (Math.max(a,c)+Math.min(b,d))/2
         }
           // 4. Adjust partition using binary search
           if(a>d){
            high = i-1
           }else{
            low = i+1
           }
    }
};