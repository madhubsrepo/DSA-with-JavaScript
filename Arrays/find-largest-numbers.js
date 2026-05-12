function findLargestNumbers(arr) {
let largest =-Infinity;
for (let i = 0; i < arr.length; i++)
{
    if (arr[i] > largest)
    {
      largest = arr[i];
    }
}
return largest;
}

let arr = [2, -1, -1, -6];
findLargestNumbers(arr); // Output: 5

let res = findLargestNumbers(arr);
console.log(res); // Output: 5