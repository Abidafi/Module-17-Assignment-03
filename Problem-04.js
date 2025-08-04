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
