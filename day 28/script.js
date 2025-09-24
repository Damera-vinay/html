// ------------------23-09-2025-----------------

// ==========================================================================//
// # using functions #
// Ques 1 : Basic Password Strength Validator
// Description :
    // Stronger passwords are essential for security. This function will perform two checks:
    // 
    //  length and character type (digit presence). Both must pass for the password to be considered  
    //    "strong enough."
// Steps:- Create a named function called checkPasswordStrength.

// ----------------------------------------------------------------------------------------------------------

// function checkPasswordStrength(password, minLength) {
//     let hasDigit = false;
//     if(password.length<minLength){
//         return false;
//     }

//     for( let i of password){
//         if(i>=0 && i<=9){
//             hasDigit=true;

//         }
        
//     }return hasDigit;
    
// }
// let x = prompt("Enter a number:");
// let  value = checkPasswordStrength(x,8);
// console.log(value);
// =================================================================================
// Ques 2: Character Type Analyzer (Word Contains Vowel & Consonant)

    // - Create a function that checks if a single given word contains at least one vowel AND at least one consonant (non-vowel letter).
// Steps:- Create a named function called analyzeWordForVowelConsonant.

// -------------------------------------------------------------------------------------------------------

// function analyzeWordForVowelConsonant(word){
//     let vowel =false;
//     let consonant = false;
//      for(let i of word){
//         i.toLowerCase();
//             if(i=='a' ||i=='o'||i=='e'||i== 'i' ||i== 'u' ){
//                 vowel = true;
//             }else{
//                 consonant=true;
//             }
//      }
//         if( vowel && consonant){
//             console.log("The string contains vowels and consonants");
//         }
//         else if(vowel){
//             console.log("The string contains only vowels");
//         }else{
//          console.log("The string contains only consonants");
//         }
     
// }
// let x = prompt("Enter a number:");
// let value = analyzeWordForVowelConsonant(x);

// ==============================================================================

// Ques 3 : Basic String Reverser    (Function Expression)
    // - Create a function expression that reverses a given string. For example, "hello" becomes "olleh".
// Steps:// - Assign an anonymous function to const reverseString.
// - It accepts one string parameter: inputString.
 // - Create an empty string reversedString.
 // - Loop through inputString from its last character down to the first.

// ----------------------------------------------------------------------------------------------


// let x = function reverses(a){
//    let reverseString =" ";
//    for(let i =a.length;i>=0;i--){
//     reverseString= reverseString + a.charAt(i); 
//    }
//    return reverseString;
// }

// let y = prompt("Enter a number:");
// console.log(x(y));

// ==================================================================================================

// Ques 4 :    Simple Username Case Converter    (Arrow Function)--------
    // - Create an arrow function that takes a username string and returns it converted to all lowercase for standardization.
// Steps:  // - Define the Arrow Function: Assign it to a const variable toLowercaseUsername.

// --------------------------------------------------------------------------------------

// let string = (n)=>{
//     return n.toLowerCase(); } 
// let y = prompt("Enter a number:"); 
// console.log(string(y));
