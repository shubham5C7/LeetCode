/**
 * @param {number[]} customers
 * @param {number[]} grumpy
 * @param {number} minutes
 * @return {number}
 */
var maxSatisfied = function(customers, grumpy, minutes) {
    // Count customers who are already satisfied
    // select any 3 consecutive minutes and sum them 
    // Add both results

let sum  = 0
for(let i=0;i<customers.length;i++){
    if(grumpy[i] === 0){
     sum+=customers[i]
    }
}

let sumval = 0
for(let i=0;i<minutes;i++){
    if(grumpy[i] === 1){
        sumval+=customers[i]
    }
}
let maxVal = sumval
  for(let i = minutes; i < customers.length; i++){
    if(grumpy[i-minutes]===1){
     sumval -= customers[i-minutes];
    }
    if(grumpy[i] === 1){
            sumval += customers[i];
        }

        maxVal = Math.max(maxVal, sumval);
  }
return sum+maxVal

};