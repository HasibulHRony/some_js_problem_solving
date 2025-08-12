//inches to feet
function inchToFeet(inch){
    const feet = inch / 12;
    return feet;
}
const height = inchToFeet(66);
console.log("His height is: ", height, "feet")


//inches to feet with description
function inchToFeet2(inch){
    const feet2 = parseInt(inch/12);
    const inches2 = inch % 12;
    const result = "You are "+ feet2 + " feet and " + inches2 + " inches.";
    return result;
}
const height2 = inchToFeet2(66);
console.log(height2)


//miles to kilometers
function mileToKilo(mile){
    const kilos = mile * 1.60934;
    return kilos;
}
const kilometers = mileToKilo(56);
console.log(kilometers)


//kilometers to miles
function mileToKilo(kilos){
    const miles = kilos * 0.621371;
    return miles;
}
const miles = mileToKilo(25);
console.log(miles)