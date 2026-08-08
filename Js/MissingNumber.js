var miSsingNumber = function(nums){

    let n = nums.length;
    let totalSum = n * (n + 1) / 2;
    let parSum = 0
    for (let i = 0; i < nums.length; i++) {
        parSum = parSum + nums[i];
    }
    return totalSum - parSum;
}

console.log("Missing Number: "+ miSsingNumber([0,3,2,1,5]));

