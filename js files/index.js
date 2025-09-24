// ------------------------------------=====================================
            //  15-09-2025
// ---------------------------------------------------------==========================

// Que 1 :  Write a 'JavaScript' program to print student details using console.log() function only.

// let n= prompt("Enter a Name :");
// let no= +prompt("Enter a Roll no :");
// let br= prompt("Enter a Branch :");
// let ad= prompt("Enter a Address :");
// let cn= prompt("Enter a College name :");
// console.log(n);
// console.log(no);
// console.log(br);
// console.log(ad);
// console.log(cn);
// =============================================================================

// Que 2 :  Write a 'JavaScript' program to declare and initialize two variable like 
// let a=10,b=20 and print the Addition, subtraction, multiplication, division, Modulation 
// operation and print the output on console.

// let a = +prompt("Enter a number :");
// let b = +prompt("Enter a number :");

// console.log(`Addition is :${a+b}`);
// console.log(`subtraction is :${a-b}`);
// console.log(`Multiplication is :${a*b}`);
// console.log(`Division is :${a/b}`);
// console.log(`Modulation is :${a%b}`);


// =-====----=-=========================================================================-
// Que 3 :  Write a 'JavaScript' program to print Addition 
// of any two positive numbers without using (+) operator and print the output on console.

// let a = +prompt("Enter a number :");
// let b = +prompt("Enter a number :");
// let res = a-(-b);
// console.log(res);

// =============================================================================================
// Que 4 :  Write a 'JavaScript' program to print sum of first and last digit of given any 2 digit 
// number and print the output on the console.

// let a = +prompt("Enter a number :");
// let b=a%10;
// let c= a/10;
// let res = b+c;
// console.log(` the result is ${Math.floor(res)}`);

// =========================================================================

// Que 5 :  Write a 'JavaScript' program to print sum of first and last digit of given
//  any 3 digit number and print the output on the console.

// let a = +prompt("Enter a number :");
// let b=a%10;
// let c= a/10;
// let d= c/10;
// let res = b+d;
// console.log(` the result is ${Math.floor(res)}`);

// ===========================================================================

// Que 6 : Write a JavaScript program to calculate and print the area of a square and 
// rectangle and print the output on the console.

// let sq = +prompt("Side of square is :");
// let rl = +prompt("Length :");
// let rb = +prompt(" breadth:");


// console.log(`The area of the square with side ${sq} is:${sq*sq}`);
// console.log(`The area of the square with side ${rl} and breadth ${rb}is: ${rl*rb}`);

// ========================================================================================================

// Que 7 :  Write a 'JavaScript' program to swap any two integer number using third variable and print the output on the console.

// let a = +prompt("Enter a number :");
// let b = +prompt("Enter a number :");

// console.log(` Before Swapping :a=${a},b=${b}`);
// let t=a;
// a=b;
// b=t;
// console.log(` Before Swapping :a=${a},b=${b}`);

// ========================================================================================================    

// Que 8 :  Write a 'JavaScript' program to swap any two integer number without using third variable and print the output on the console.
// let a = +prompt("Enter a number :");
// let b = +prompt("Enter a number :");

// console.log(` Before Swapping :a=${a},b=${b}`);
// [a,b]=[b,a];
// console.log(` Before Swapping :a=${a},b=${b}`);

// =======================================================  

// Que 9 :  Write a 'JavaScript' program to find previous multiple of 10 of given 2 digit value only.
// let a = +prompt("Enter a 2 digit value:");
// let prev = Math.floor(a/10)*10;
// console.log(`previoues is ${prev}`);



// ======================================================================

// 
// Que 10 :  Write a 'JavaScript' program to find next multiple of 10 of given 2 digit value only.
// --------
// 34

// Note : Use Math.floor() function for division. 

// let a = +prompt("Enter a 2 digit value:");
// let prev = Math.floor(a/10+1)*10;
// console.log(`previoues is ${prev}`);






// ------------------------------------=====================================
            //  16-09-2025
// ---------------------------------------------------------==========================
// Que 1 : Write a 'JavaScript' program to check and print that the given number is even or odd without using ternary operator and control statements and print the output on the console.
// --------

// let x = +prompt("Enter a number :");
// x%2==0 && console.log(`Even`) || x%2!=0 && console.log(`ODD`); 

//====================== =================

// Que 2 : Write a 'JavaScript' program to check and print the Maximum number 
// among two numbers without using ternary operator, control statements and predefined methods.

// let a = +prompt("Enter a number :");
// let b = +prompt("Enter a number :");

// a>b && console.log(`MAX ${a}`) || a<b && console.log(`MAX ${b}`);

//====================== =================

// Que 3 : Write a 'JavaScript' program to check and print the Maximum number among 
// three numbers without using ternary operator, control statements and predefined methods.

// let a = +prompt("Enter a number :");
// let b = +prompt("Enter a number :");
// let c = +prompt("Enter a number :");

// a>b && a>c && console.log(`MAX ${a}`) || b>c && console.log(`MAX ${b}`) || console.log(`MAX ${b}`);

//====================== =================

// Que 4 :  Write a 'JavaScript' program to check and print the Maximum number
//  among three numbers using ternary operator.

// let a = +prompt("Enter a number :");
// let b = +prompt("Enter a number :");
// let c = +prompt("Enter a number :");

// (a>b && a>c)? console.log(`MAX ${a}`) :(b>c)? console.log(`MAX ${b}`) : console.log(`MAX ${c}`);


//====================== =================

// Que 5 :  Write a 'JavaScript' program to check and print that given number is even or odd using ternary operator.

// let x = +prompt("Enter a number :");
// x%2==0? console.log(`Even`) :console.log(`ODD`); 

// let costPrice = 3500;
// let profitper = 27;
// let vatper = 12.7;
// let serviceChargeper =3.87;

// let sellingPrice =costPrice + (costPrice*profitper/100);
// let profit = sellingPrice -costPrice;
// let vat = (sellingPrice*vatper/100);
// let serviceCharge = (sellingPrice*serviceChargeper/100);
// let total = vat+sellingPrice+serviceCharge;



// console.log(`cost price : ${costPrice.toFixed(2)}`);
// console.log(`Profit : ${profit.toFixed(2)}`);
// console.log(`Selling price (without VAT & Service Charge): RS.${sellingPrice.toFixed(2)}`);
// console.log(`VAT (12.7%): RS.${vat.toFixed(2)}`);
// console.log(`Service Charge (3.87%): Rs.${serviceCharge.toFixed(2)}`);
// console.log(`Total Selling Price (with VAT & Service Charge): Rs.${total.toFixed(2)}`);

// ===========================================================================================
                    //   16-09-2025
// =============================================================================================
// Que 2 : Develop a program for an online bus ticket booking platform called "Bus Ticket Booker."
// ------  The platform offers tickets for a fixed price of Rs. 300 per seat. However, there are discounts available for senior citizens.





// let tickets = +prompt("number of tickets:");
// let age = +prompt("age of the passenger:");
// let pricePerTicket = 300;
// let totalCost = tickets * pricePerTicket;
// let discount = (age >= 60 && age <= 100) ? totalCost * 0.2 : 0;
// let finalCost = totalCost - discount;

// console.log(`Total cost before discount: Rs. ${totalCost.toFixed(2)}`);
// console.log(`Discount amount: Rs. ${discount.toFixed(2)}`);
// console.log(`Total cost after discount: Rs. ${finalCost.toFixed(2)}`);























