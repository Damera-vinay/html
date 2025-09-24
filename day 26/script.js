// # Using for Loop #
// Que 1.    Calculating Sum of First 'N' Numbers
// Calculate the total sum of all positive integers up to a given number 'N'.


// let n = +prompt("Enter a number");
// let sum=0;
// let i;
// for(let i=1 ;i <= n;i++){
//     sum +=i ;
//     console.log(`Adding ${i}. Current sum: ${sum}`);
// }
// console.log(`Total sum of first ${i} numbers is: ${sum}`);

// =================================================================================

// Que 2.     Displaying Progress Bar Segments

//      Render a visual progress bar by displaying a fixed number of segments.

//  Progress: *
//  Progress: **
//  Progress: ***
//  Progress: ****
//  Progress: *****

// let n = "* ";
// for(let i=1;i<=5 ;i++){
//   let b="  Progress: "
//     for(let j=1;j<=i;j++){
//         b+=n+" ";
//     }
//     console.log(b);
// }
// console.log("--- Progress Bar Complete --- ");

//             Progress: =
            // Progress: ==
            // Progress: ===
            // Progress: ====
            // Progress: =====
            // Progress: ======
            // Progress: =======
            // Progress: ========
            // Progress: =========
            // Progress: ==========
            // --- Progress Bar Complete ---

// let num = +prompt("Enter a  number:");
// let n = "= ";
// for(let i=1;i<=num ;i++){
//   let b="  Progress: "
//     for(let j=1;j<=i;j++){
//         b+=n+" ";
//     }
//     console.log(b);
// }
// console.log("--- Progress Bar Complete --- ");

// =====================================================================================


// Sample input :    password = Pass123
// Sample output: --- Password Complexity Check for 'Pass123' ---
//         Password strength: Strong (Contains digit and uppercase).
//         --- Check Complete ---

// let password = +prompt("Enter a password"); // You can change this value for testing

// console.log(`--- Password Complexity Check for '${password}' ---`);                                             

// let hasDigit = /[0-9]/.test(password);
// let hasUpper = /[A-Z]/.test(password);

// if (hasDigit && hasUpper) {
//     console.log("Password strength: Strong (Contains digit and uppercase).");
// } else if (hasDigit) {
//     console.log("Password strength: Medium (Contains digit only).");
// } else if (hasUpper) {
//     console.log("Password strength: Medium (Contains uppercase only).");
// } else {
//     console.log("Password strength: Weak (No digit or uppercase).");
// }

// console.log("--- Check Complete ---");

// =====================================================================================

//  Sample input :    password = Pass123
//  <* Sample input :    password = Pass123
//     Sample output: --- Password Complexity Check for 'Pass123' ---
//             Password strength: Strong (Contains digit and uppercase).
//             --- Check Complete ---*>
/* Password Complexity Check */


// let password = prompt("Enter a password");
// let digitCount = false;
// let lowercases = false
// let uppercase = false;
// for(let i=1;i<password.length;i++){
//    if(lowercases&&uppercase ){

//    }
// }






// let Password = prompt("Enter a password"); // Fixed length assumed for this scenario

// let digitCount = 0;
// let upperCount = 0;

// for (let i = 0; i < Password.length; i++) {
//     let ch = Password[i];
//     if (ch >= '0' && ch <= '9') {
//         digitCount++;
//     } else if (ch >= 'A' && ch <= 'Z') {
//         upperCount++;
//     }
// }

// if (digitCount > 0 && upperCount > 0) {
//     console.log("Password strength: Strong (Contains digit and uppercase).");
// } else if (digitCount > 0 && upperCount === 0) {
//     console.log("Password strength: Medium (Contains digit and lowercases).");
// } else if (upperCount > 0 && digitCount === 0) {
//     console.log("Password strength: Medium (Contains uppercases).");
// } else {
//     console.log("Password strength: Weak (No digit or uppercase).");
// }

// console.log("--- Check Complete ---");



/* Coin Toss Probability Estimation */
// let numberOfTrials = +prompt("Enter number of coin toss trials:");
// // let headCount = 0;

// for (let i = 0; i < numberOfTrials; i++) {
//     if (Math.random() < 0.5) {
//         headCount++;
//     }
// }

// console.log(`${numberOfTrials} Coin Toss Trials`);
// console.log(`Total Heads: ${headCount}`);
// console.log(`Estimated Probability of Heads: ${(headCount / numberOfTrials * 100).toFixed(2)}%`);








