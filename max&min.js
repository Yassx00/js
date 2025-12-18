// Function to find max
function findMax(arr) {
    if (arr.length === 0) return undefined; 
    let max = arr[0]; 
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

// Function to find min
function findMin(arr) {
    if (arr.length === 0) return undefined; 
    let min = arr[0]; 
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < min) {
            min = arr[i]; 
        }
    }
    return min;
}

// Example 
const numbers = [4, 7, 1, 9, -3, 10];

console.log("Maximum:", findMax(numbers)); 
console.log("Minimum:", findMin(numbers)); 