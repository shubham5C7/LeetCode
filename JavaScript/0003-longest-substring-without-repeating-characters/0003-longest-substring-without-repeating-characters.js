/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function(s) {
    let left = 0,minlength =0
    let st = new Set()

    for(let right =0;right<s.length;right++){
        let ch  = s[right]
       while(st.has(ch)){
            st.delete(s[left])
            left++
        }
        st.add(ch)
   
        minlength = Math.max(minlength,right-left+1)
    }
    return minlength;
};