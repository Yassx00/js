function filterArray(arr, condition) {
    let res = []; 
    for (let i = 0; i < arr.length; i++) 
        {
        if (condition(arr[i])) 
            { 
            res.push(arr[i]); 
            }
        }
    return res; 
}

// exemple
const numbers = [2, 7, 1, 9, 4, 10];
const filtered = filterArray(numbers, num => num > 5);