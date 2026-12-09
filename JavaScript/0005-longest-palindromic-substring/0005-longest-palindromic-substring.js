/**
 * @param {string} s
 * @return {string}
 */
var longestPalindrome = function(s) {
    let res = ''

function palindrom(left,right){
    while(left >= 0 && right < s.length && s[left] === s[right]){
        left--
        right++
    }
    return s.substring(left+1,right)
}

    for(let i=0;i<s.length;i++){
        let odd = palindrom(i,i)

        let even = palindrom(i,i+1);

        if(odd.length > res.length){
            res = odd
        }
        if(even.length > res.length){
            res = even
        }
    }
    return res
};