// Task-3:
// Write a function to count the number of vowels in a string.

function vowelCount(str){
    let count = 0;
    const vowels = ['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U'];
    for(let letter of str){
        if(vowels.includes(letter)){
            count++;
        }
    }
    return count;
}

let statement = "The quick brown fox jumps over the lazy dog."
let counted = vowelCount(statement);
console.log(counted)