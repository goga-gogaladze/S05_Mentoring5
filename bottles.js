// Water for Camping/Hiking

const people = 7;
const litersPerPerson = 2;
const bottleSize = 5;

let totalWater = people * litersPerPerson
let leftOverWater = totalWater % bottleSize
let fullBottles = (totalWater - leftOverWater) / bottleSize

if (leftOverWater > 0) {
    fullBottles = fullBottles + 1;
}

console.log (`საჭიროა ${totalWater} ლიტრი - იყიდე ${fullBottles} ბოთლი`)
