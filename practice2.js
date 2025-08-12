// Task-2:
// You are given an array of numbers. Count how many times the a number is repeated in the array.

// sample-input: numbers = [5,6,11,12,98, 5]

// find: 5

// output: 2


// sample-input:

// numbers = [5,6,11,12,98, 5]

// find: 25

// output: 0

function findNumber(array, find) {
    let count = 0;
    for (let num of array) {
        if (num === find){
            count++;
        }
    }
    return count;
}
let numbers = [5, 6, 11, 5, 98, 5];
let countNums = findNumber(numbers, 5);
console.log(countNums)