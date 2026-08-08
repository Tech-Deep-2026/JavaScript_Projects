// Sum of n numbers

function sum(n){
    if(n==0) return 0;
    if(n > 0){
    
    }
    return n + sum(n-1);
}

console.log("Sum: "+ sum(5));


// factorial of n
// If someone inputs n = 0, the factorial of 0 is 1.Mathematically, 0! = 1.

// factorial(n):
//     if n == 0 or n == 1: ---> should be the base case
//         return 1
//     return n * factorial(n - 1)


function recFactorial(n){
    //what if imput is zero?
    if (n==1) return 1;
    if(n > 1){
        return n * recFactorial(n-1);
    }
}
console.log("factorial :"+ recFactorial(5));


// Power of 2

function powerOfTwo(n){
    if (n==1) return true;
    else if(n%2 != 0 || n<1) return false;
    return powerOfTwo(n/2);
}

console.log("Is power of 2: "+ powerOfTwo(8));

// Fibbonacci series

function Fibbo(n){
    if (n<=1) {
        return n;
    }

return Fibbo(n-1)+Fibbo(n-2);
}

console.log("Fibbonacci: "+Fibbo(5));