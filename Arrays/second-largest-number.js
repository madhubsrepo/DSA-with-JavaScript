function secondLargest(arr) {
    let largest = -Infinity;
    let secondLargest = -Infinity;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > largest) {
            secondLargest = largest;
            largest = arr[i];
        } else if (arr[i] > secondLargest) {
            secondLargest = arr[i];
        
        }
    }
    return secondLargest;
    
}

let arr = [2, -1, 3, -4, 5, -6];

let res = secondLargest(arr);
console.log(res); // Output: 3    