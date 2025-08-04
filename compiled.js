/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here
area = area/2
console.log(area);

/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
//write your code here
if(money >= 25000){
    console.log("Laptop");
}
else if(money >= 10000){
    console.log("Cycle");
}
else {
    console.log("Chocolate");
}

/** Problem -03 ( Medicine Planner ) */
var lastDay = 11;
//write your code here
if (lastDay <= 3 || lastDay > 30) {
    console.log("Value must be from 4 to 30");
} else {
    for (let day = 1; day <= lastDay; day++) {
        if (day % 3 === 0) {
            console.log(`${day} - medicine`);  
        } else {
            console.log(`${day} - rest`);      
        }
    }
}

/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.jpg";
//write your code here
const extension = fileName.split('.').pop().toLowerCase();
if (fileName.startsWith("#") || extension === "pdf" || extension === "docx") {
    console.log("Store")
}
else {
    console.log("Delete")
}

/** Problem 05 - ( PH Email Generator )  */
var student= { name: "jhankar" , roll: 1014 ,department: "cse" };
//write your code here
const nPart = student.name;
const rPart = student.roll;
const dPart = student.department;
console.log(`${nPart}${rPart}.${dPart}@ph.ac.bd`);

/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here
let currentSalary = startingSalary;
    
for (let year = 1; year <= experience; year++) {
    currentSalary *= 1.05; 
}
console.log(currentSalary.toFixed(2));