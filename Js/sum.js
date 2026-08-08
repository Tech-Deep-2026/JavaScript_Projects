function sum(...args) {
    // Your implementation
    console.log(args.reduce((acc, curr) => acc+curr, 0));

    return args.reduce((acc, curr) => acc+curr, 0)
}
sum(4,2,6,8);

//For the purpose of user debugging.
// sum(10, 20, 3, 40);

// console.log(sum());