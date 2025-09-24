let arr = [];
for (let i = 0; i < 10; i++) {
    let input = prompt(`Enter element ${i + 1}:`);
    arr.push(input);
}
console.log("Array elements:");
arr.forEach((element, index) => {
    console.log(`Element ${index + 1}: ${element}`);
});