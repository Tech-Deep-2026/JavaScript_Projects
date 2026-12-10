
const mySqrt = function (x){
    if (x < 2 ) return x;

    var left = 1;
    var right = Math.floor(x/2);

    while ( left <= right){
        let mid = Math.floor((left+right)/2);
        let square = mid * mid ;

        if (square === x) return mid;
        if(square < x){
            left = mid + 1;
        }
        else{
            right = mid - 1;
        }
    }
    return right;
}

console.log("Square root: "+mySqrt(8));
console.log("Square root: "+mySqrt(-25));
console.log("Square root: "+mySqrt(3));