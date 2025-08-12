// Task-4:
// Write a function to find the longest word in a given string.

// sample-input: I am learning Programming to become a programmer

// sample-output: Programming

function longestWord(statement){
    let statementArray = statement.split(" ");
    let lengthCount = 0;
    let biggestWord = "";
    for(let word of statementArray){
        
        if(word.length>lengthCount){
            biggestWord = word;
        }
    }
    return biggestWord;
}
let lengthCounted = longestWord("I am learning Programming to become a programmer");
console.log(lengthCounted)