// The initial numbers that must be verified.
const n1 = 10;
const n2 = 15;
const n3 = 20;
const n4 = 5;

// Check one: add up to 50
// This is a fairly simple operation using
// arithmetic operators and a comparison.
const isSum50 = (n1 + n2 + n3 + n4) == 50;

// Check two: at least two odd numbers
// Here, we use modulus to check if something is odd.
// Since % 2 is 0 if even and 1 if odd, we can use
// arithmetic to count the total number of odd numbers.
const isTwoOdd = (n1 % 2) + (n2 % 2) + (n3 % 2) + (n4 % 2) >= 2;

// Check three: no number larger than 25
// This time, we use the OR operator to check
// if ANY of the numbers is larger than 25.
const isOver25 = n1 > 25 || n2 > 25 || n3 > 25 || n4 > 25;

// Check four: all unique numbers
// This is long, and there are more efficient
// ways of handling it with other data structures
// that we will review later.
const isUnique = n1 != n2 && n1 != n3 && n1 != n4 && n2 != n3 && n2 != n4 && n3 != n4;

// Here, we put the results into a single variable 
// for convenience. Note how we negate isOver25 using
// the ! operator. We could also have tested for 
// "isUnder25" as an alternative.
const isValid = isSum50 && isTwoOdd && !isOver25 && isUnique;

// Finally, log the results.
console.log(isValid);

// Checking to see if its in the 5 family
const n1Equal5 = n1 % 5 ==0;
const n2Equal5 = n2 % 5 ==0;
const n3Equal5 = n3 % 5 ==0;
const n4Equal5 = n4 % 5 ==0;
console.log(n1Equal5, n2Equal5, n3Equal5, n4Equal5)

console.log(isOver25)
// Checking to see if n1 is grader than n4

const whoBigger = n1 > n4
console.log(whoBigger)

//Subtracting n1 with n2
const wedele = n1-n2;
console.log(wedele)

//mutiplying by n3
const weMult = wedele * n3;
console.log(weMult)

//mod with n4
const weMod= weMult % n4;
console.log(weMod)

//Practical Math
const distance = 1500;
const feulGallon=3;
// const budget = 175;

// At 55 miles per hour, you get 30 miles per gallon.
const miles55 = distance / 30;
console.log(`It will be ${miles55} gallons of fuel.`)



