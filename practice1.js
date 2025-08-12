// Task-1:
// Write a function to convert temperature from Celsius to Fahrenheit.


function toFahrenheit(temp) {
    let fahrenTemp = ((9 / 5) * temp) + 32;
    return fahrenTemp;
}
const temp = toFahrenheit(33.6);
console.log(temp)