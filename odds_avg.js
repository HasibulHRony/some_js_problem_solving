function oddsAvg(nums){
    let odds = []
    let sum = 0;
    for(let num of nums){
        if(num % 2 !== 0){
            odds.push(num);
        }
    }
    for(let odd of odds){
        sum = sum + odd;
    }
    let finalAvg = sum / odds.length;
    return finalAvg;
}
const numbers = [88, 75, 47, 68, 91, 73, 56, 23]
const avg = oddsAvg(numbers)
console.log("the average of all odd numbers is: ", avg)