const arr = [2,6,3,8,5];

const output = arr.map((x) => x*x);
console.log(output);

const result = arr.filter((x)=>x>3);
console.log(result);

// var InArr = [7,1,6,9,5,4];

// function maxProfit() {

//     var min = InArr[0];
//     var maxProff = 0;

//     for (let i = 0; i < InArr.length; i++) {
//         if (InArr[i] - min > maxProff) {
//              maxProff = InArr[i] - min;
//         }
//         if(InArr[i]< min){
//             min = InArr[i];
//         }
//     }
//  return maxProff;
    
// }

console.log(maxProfit);