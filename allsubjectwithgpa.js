const subject = ["Bangla", "English", "Mathematics", "Global Studies", "Religion", "ICT", "Physics", "Chemistry", "Biology", "Higher Mathematics"];

let marks = [78,69,67,89,86,98,65,78,80,80];

const subjectWiseMark ={
name: subject,
marks,
};
let singleSubject = "";
let subjectMark = "";
let pointForMark = null;
let gradeForSubject = "";
let sumPoint = 0;
// let forMark = "";
for( let i = 0; i < subject.length;i++){
    singleSubject = `Subject: ${subject[i]} `;
    subjectMark = `Marks: ${marks[i]}`
    sumPoint = sumPoint + pointForMark;
    let forMark = marks[i];
 
 switch (true) {
  case forMark >= 80 && forMark <= 100:
    pointForMark = 5;
    gradeForSubject = "A+"
    break;
  case forMark >= 70 && forMark <= 79:
    pointForMark = 4;
    gradeForSubject = "A"
    break;
  case forMark >= 60 && forMark <= 69:
    pointForMark = 3.5;
    gradeForSubject = "A-"
    break;
  case forMark >= 50 && forMark <= 59:
    pointForMark = 3;
    gradeForSubject = "B"
    break;
  case forMark >= 40 && forMark <= 49:
    pointForMark = 2.5;
    gradeForSubject = "C"
    break;
  case forMark >= 33 && forMark <= 39:
    pointForMark = 2;
    gradeForSubject = "D"
    break;

  default:
    pointForMark = "Fail";
    gradeForSubject = "F"
    break;
}

console.log(singleSubject, subjectMark, `GPA: ${pointForMark} , Grade: ${gradeForSubject}`)
}
console.log(`4th subject point ${pointForMark}`)
const fourthSubjectBonus = pointForMark-2;
console.log(`4th subject point bonus ${fourthSubjectBonus}`)
const totalPoint = sumPoint-2;
const totalGPA = totalPoint/9;
let avaregeGrade = "";
switch (true) {
  case totalGPA >= 5:
    grade = "A+";
    break;

  case totalGPA <= 4.99 && totalGPA >= 4:
    grade = "A";
    break;
    case totalGPA<= 3.99 && totalGPA >= 3.50:
    grade = "A-";
    break;
    case totalGPA <= 3.49 && totalGPA >= 3.00:
    grade = "B";
    break;
    case totalGPA <= 2.99 && totalGPA >= 2.50:
    grade = "c";
    break;
    case totalGPA <= 2.49 && totalGPA <= 2.00:
    grade = "D";
    break;

  default:
    grade = "Fail";
    break;
}

console.log(`Avarege GPA: ${totalGPA.toFixed(2)} and Grade: ${grade}`)