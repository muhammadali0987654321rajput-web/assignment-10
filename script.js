//Q: 1.
// let city = prompt("inter your city name");

// if (city == "karachi") {
//     alert("welcome to city of light")
// }

//Q: 2.
// let gender = prompt("gender");

// if (gender == "mail") {
//     alert("good morning sir");
// } else if (gender == "femail") {
//     alert("good Morning Mam");
// } else {
//     alert("Please Enter Your Gender");
// };

//Q: 3.
// let color = prompt("Enter traffic signal color");

// if (color == "red") {
//     alert("Must Stop");
// }
// else if (color == "yellow") {
//     alert("Ready to move");
// }
// else if (color == "green") {
//     alert("Move now");
// }

// Q: 4.
// let fuel = +prompt("Enter remaining fuel in litres");

// if (fuel < 0.25) {
//     alert("Please refill the fuel in your car");
// }

//Q: 5.
//1.
// var a = 4;

// if (++a === 5) {
//     alert("given condition for variable a is true");
// }
//2.
var b = 82;

if (b++ === 83) {
    alert("given condition for variable b is true");
}
// //3.
// var c = 12;

// if (c++ === 13) {
//     alert("condition 1 is true");
// }

// if (c === 13) {
//     alert("condition 2 is true");
// }

// if (++c < 14) {
//     alert("condition 3 is true");
// }

// if (c === 14) {
//     alert("condition 4 is true");
// }
// //4.
// var materialCost = 20000;
// var laborCost = 2000;

// var totalCost = materialCost + laborCost;

// if (totalCost === laborCost + materialCost) {
//     alert("The cost equals");
// }
// //5.
// if (true) {
//     alert("True");
// }

// if (false) {
//     alert("False");
// }
// //6.
// if ("car" < "cat") {
//     alert("car is smaller than cat");
// }

//Q: 6.
// let subject1 = +prompt("Enter marks of Subject 1");
// let subject2 = +prompt("Enter marks of Subject 2");
// let subject3 = +prompt("Enter marks of Subject 3");

// let totalMarks = 300;
// let marksObtained = subject1 + subject2 + subject3;
// let percentage = (marksObtained / totalMarks) * 100;

// let grade;
// let remarks;

// if (percentage >= 80) {
//     grade = "A-one";
//     remarks = "Excellent";
// }
// else if (percentage >= 70) {
//     grade = "A";
//     remarks = "Good";
// }
// else if (percentage >= 60) {
//     grade = "B";
//     remarks = "You need to improve";
// }
// else {
//     grade = "Fail";
//     remarks = "Sorry";
// }

// document.write("<h1>Marks Sheet</h1>");
// document.write("Total Marks: " + totalMarks + "<br>");
// document.write("Marks Obtained: " + marksObtained + "<br>");
// document.write("Percentage: " + percentage + "%<br>");
// document.write("Grade: " + grade + "<br>");
// document.write("Remarks: " + remarks);

//Q: 7.
// let secretNumber = 7;

// let guessNumber = +prompt("Guess the secret number (1 to 10)");

// if (guessNumber === secretNumber) {
//     alert("Bingo! Correct answer");
// }
// else if (guessNumber + 1 === secretNumber) {
//     alert("Close enough to the correct answer");
// }

//Q: 8.
// let number = +prompt("Enter a number");

// if (number % 3 === 0) {
//     alert("Number is divisible by 3");
// }

//Q: 9.
// let number = +prompt("Enter a number");

// if (number % 2 === 0) {
//     alert("Even Number");
// }
// else {
//     alert("Odd Number");
// }

//Q: 10.
// let temperature = +prompt("Enter temperature");

// if (temperature > 40) {
//     alert("It is too hot outside.");
// }
// else if (temperature > 30) {
//     alert("The Weather today is Normal.");
// }
// else if (temperature > 20) {
//     alert("Today's Weather is cool.");
// }
// else if (temperature > 10) {
//     alert("OMG! Today's weather is so Cool.");
// }

//Q: 11.
// let num1 = +prompt("Enter first number");
// let num2 = +prompt("Enter second number");

// let operation = prompt("Enter operation (+, -, *, /, %)");

// if (operation === "+") {
//     alert(num1 + num2);
// }
// else if (operation === "-") {
//     alert(num1 - num2);
// }
// else if (operation === "*") {
//     alert(num1 * num2);
// }
// else if (operation === "/") {
//     alert(num1 / num2);
// }
// else if (operation === "%") {
//     alert(num1 % num2);
// }