function ignoreDouble(array){
    let netNames = [];
    for(let name of array){
        if(netNames.includes(name) === false){
            netNames.push(name);
        }
    }
    return netNames;
}
const nameLists = ["Bikas", "Robin", "Emamul", "Siju", "Emamul", "Limon", "Siju", "Limon"]
const candidates = ignoreDouble(nameLists);
console.log(candidates);