var findMedianSortedArrays = function(nums1, nums2) {
    if (nums1.length > nums2.length) {
        return findMedianSortedArrays(nums2, nums1);
    }

    let m = nums1.length;
    let n = nums2.length;

    let low = 0;
    let high = m;

    while (low <= high) {
        let i = Math.floor((low + high) / 2);
        let j = Math.floor((m + n + 1) / 2) - i;

        let a = i === 0 ? -Infinity : nums1[i - 1];
        let b = i === m ? Infinity : nums1[i];

        let c = j === 0 ? -Infinity : nums2[j - 1];
        let d = j === n ? Infinity : nums2[j];

        if (a <= d && c <= b) {
            if ((m + n) % 2 === 1) {
                return Math.max(a, c);
            }

            return (Math.max(a, c) + Math.min(b, d)) / 2;
        }

        if (a > d) {
            high = i - 1;
        } else {
            low = i + 1;
        }
    }
};