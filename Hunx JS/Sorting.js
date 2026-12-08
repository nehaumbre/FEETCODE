//bubble sort
// Average Complexity	O(n2)
// Best Case	O(n)
// Worst Case	O(n2)
// Space Complexity	O(1)
/*1. Why O(n²)?
    Bubble Sort has two nested loops:
    - Outer loop: Runs approximately n times.
- Inner loop: Runs n-1, then n-2, then n-3 ... times.
 */
const Bubble = (numArray) =>{
    for(let i=0;i< numArray.length;i++){
        let swapped = false
        for(let j=0;j<numArray.length-i-1;j++){ //optimized
            if(numArray[j]>numArray[j+1]){
                let temp = numArray[j];
                numArray[j]=numArray[j+1];
                numArray[j+1]=temp;
                swapped = true;
            }
        }
        if(!swapped) break; //if no swaps we stop
    }
    return numArray;
}

console.log("Starting Bubble Sort")
console.log(Bubble([5,1,4]))
console.log(Bubble([1,4]))
console.log("Ending Bubble Sort")
console.log("================================================")




// Complexity
// - Best case: O(n²)
// - Average case: O(n²)
// - Worst case: O(n²)


const SeSO = (A)=>{
    for(let i = 0 ;i<A.length-1;i++){
        let min = i
        for(let j=i+1;j<A.length;j++){
            if(A[j]<A[min]){
                min = j
            }
        }
        let temp = A[i]
        A[i] = A[min]
        A[min] = temp
    }
    return A
}

console.log(SeSO([90,5, 1, 4, 2, 7]));

const Selection = (numArray) =>{
    for(let i=0;i<numArray.length;i++){
        let minIndex = i
        for (let j=i+1;j<numArray.length;j++){
            if(numArray[j]<numArray[minIndex]){
                minIndex = j;
            }
        }
            let temp = numArray[i];
            numArray[i] =numArray[minIndex]
            numArray[minIndex]=temp;

    }
    return numArray;
}
console.log("Starting Selection Sort")
console.log(Selection([5,1,4]))
console.log(Selection([1,4]))
console.log("Ending Selection Sort")