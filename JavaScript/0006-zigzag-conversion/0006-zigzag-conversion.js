/**
 * @param {string} s
 * @param {number} numRows
 * @return {string}
 */
var convert = function(s, numRows) {
  if(numRows === 1 || s.length <= numRows )   return s;

  let rows = new Array(numRows).fill("")
  let row = 0
  let dir = 1

  for(let ch of s){
   rows[row] += ch

if(row === 0) dir = 1
if(row===numRows-1) dir = -1


row+=dir
  } 
  return rows.join("")
};