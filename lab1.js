// Step 1: Import readline module to take user input
const readline = require("readline");

// Step 2: Create interface for input/output
const rl = readline.createInterface({
    input: process.stdin,      // Read from keyboard
    output: process.stdout     // Print to console
});

// Step 3: Ask questions one by one (nested callbacks)
rl.question("Enter name: ", function(name) {
    rl.question("Enter grade: ", function(grade) {
        rl.question("Enter subjects (comma separated): ", function(sub) {

            // Step 4: Create student object
            let student = {
                name: name,                     // Property: stores name
                grade: Number(grade),           // Convert string to number!
                subjects: sub.split(","),       // Split "math,science" into ["math", "science"]
                
                // Method: function inside object
                displayInfo: function() {
                    console.log("Name:", this.name);           // this = student object
                    console.log("Grade:", this.grade);
                    console.log("Subjects:", this.subjects.join(", ")); // Array back to string
                }
            };

            // Step 5: Call the method
            student.displayInfo();

            // Step 6: Add new property dynamically
            student.passed = (student.grade >= 40);

            // Step 7: Print all properties (skip methods)
            console.log("\n--- Student Details ---");
            for (let key in student) {           // Loop through each key in object
                if (typeof student[key] !== "function") {   // Skip if it's a function
                    console.log(key + ":", student[key]);
                }
            }

            rl.close();  // Close the input stream (IMPORTANT!)
        });
    });
});