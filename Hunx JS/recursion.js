//Print numbers from N to 1.

const print1TON = (n) => {
    if(n===0) return
    print1TON(n-1)
    console.log(Number(n));
}
console.log("Print 1 to N")
print1TON(5)



const printNTO1 = (n) => {
    if(n===0) return
    console.log(Number(n));
    printNTO1(n-1)

}
console.log("Print N to 1")
printNTO1(5)


const sumOfNNaturalNos = (n) =>{
    if(n===0) return 0;
    return sumOfNNaturalNos(n-1) + n
}

console.log(sumOfNNaturalNos(5))

// Factorial of N.

const Factorial = (n) =>{
    if(n===0) return 1;
    return Factorial(n-1) * n
}

console.log(Factorial(5))


const Fibonacci = (n) =>{

    if(n===0) return 0;
    if(n===1) return 1;

    return Fibonacci(n - 1) + Fibonacci(n - 2);
}

console.log(Fibonacci(0)); // ?
console.log(Fibonacci(1)); // ?
console.log(Fibonacci(5)); // ?
console.log(Fibonacci(6)); // ?
console.log(Fibonacci(7)); // ?

//     Reverse a string.
//     Fibonacci series.
//     Check palindrome using recursion.