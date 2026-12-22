/**
 * @param {string} blocks
 * @param {number} k
 * @return {number}
 */
var minimumRecolors = function(blocks, k) {
    let cnt = 0
    for(let i=0;i<k;i++){
        if(blocks[i] === "W"){
            cnt++
        }
    }
    let maxCnt = cnt;
    for(let i=k;i<blocks.length;i++){
        if(blocks[i-k] === "W"){
         cnt--
        }
         if(blocks[i] === "W"){
            cnt++
        }
        maxCnt = Math.min(maxCnt,cnt)
    }
    return maxCnt
};