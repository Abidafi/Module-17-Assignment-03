/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here
let currentSalary = startingSalary;
    
for (let year = 1; year <= experience; year++) {
    currentSalary *= 1.05; 
}
console.log(currentSalary.toFixed(2));