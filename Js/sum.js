// function sum(...args) {
//     // Your implementation
//     console.log(args.reduce((acc, curr) => acc+curr, 0));

//     return args.reduce((acc, curr) => acc+curr, 0)
// }
// sum(4,2,6,8);

//For the purpose of user debugging.
// sum(10, 20, 3, 40);

// console.log(sum());

 function twoSum(nums, target) {

    for(let i=0; i<nums.length;i++){
        for(let j=i+1; j<nums.length;j++){
            
           result = nums[i] + nums[j];
           console.log(target);
           
        }
         if(result !=target){
            i++;
        }
        else {
            return i, j;
        }

        
    } 
};

twoSum([3, 2, 4],6);