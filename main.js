var students = ["Ali", "Ahmed", "Sara", "Ayesha", "Usman"];
// Add
students.unshift("Fatima");
students.push("Zain");
// Remove
students.pop();
students.shift();
// Insert & Replace
students.splice(2, 0, "Hassan");
students.splice(3, 1, "Bilal");
// Extract
var extracted = students.slice(1, 4);
// Output
alert("Final Students: " + students + "\nExtracted: " + extracted);

console.log("Final Students:", students);
console.log("Extracted:", extracted);