/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function(s) {
    let left=0,mindiff=0
    let st = new Set()

    for(let right=0;right<s.length;right++){
        while(st.has(s[right])){
         st.delete(s[left])
         left++
    }
    st.add(s[right])

 mindiff = Math.max(mindiff,right-left+1)

    }

 return  mindiff
};