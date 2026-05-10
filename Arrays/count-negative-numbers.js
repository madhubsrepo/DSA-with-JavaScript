function countNegatives(arr)
{
    let count = 0;
    for (let i = 0; i < arr.length; i++)
    {
        if (arr[i] < 0)
        {
            count++;
        }
    }
    return count;
}

let arr = [2, -1, 3, -4, 5, -6];

countNegatives(arr); // Output: 3

let res = countNegatives(arr);

console.log(res); // Output: 3