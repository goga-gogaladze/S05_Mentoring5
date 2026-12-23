const hour = 22; 
const minute = 45; 
const closeHour = 22; 
const closeMinute = 30; 
//დრო წუთებად გადაიყვანე (საათი * 60 + წუთი). თუ ახლა დაკეტვის დრო ან მეტია - "კაფე დაკეტილია", სხვა შემთხვევაში,
const now = hour * 60 + minute;
const closingTime = closeHour * 60 + closeMinute;
const remaining = closingTime + now;
//თუ დაკეტვამდე 30 წუთი ან ნაკლებია - "დაკეტვამდე X წუთია - ჩქარა!", სხვა შემთხვევაში - "კაფე ღიაა". დაბეჭდე: "ახლა 22:45 - კაფე დაკეტილია".
if (now >= closingTime) {
  console.log(`ახლა ${hour}:${minute} - კაფე დაკეტილია`);
} else if (remaining <= 30) {
  console.log(`ახლა ${hour}:${minute} - დაკეტვამდე ${remaining} წუთია - ჩქარა!`);
} else {
  console.log(`ახლა ${hour}:${minute} - კაფე ღიაა`);
}