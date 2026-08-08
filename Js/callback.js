console.log("Start");

// document.getElementById("btn").addEventListener("click", function(){
//     console.log("Callback");
// });
// console.log("End of the code");


var moveZero = function (arrZero) {
    let x = 0;
    for(let i = 0; i < arrZero.length; i++)
    {
        if (arrZero[i] !== 0) {
            arrZero[x] = arrZero[i];
            x++;
        }
    }

    // for(let i=x; i < arrZero.length; i++ ){
    //     arrZero[i] = 0;
    // }
}
console.log(moveZero([0,1,3,0,12,0]));