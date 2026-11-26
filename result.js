const bangla = 82;
const banglaGrade = {
    subject: "bangla",
    grade: "A+",
    GPA: 5
};
console.log(`Subject: ${banglaGrade.subject} Grade: ${banglaGrade.grade} GPA: ${banglaGrade.GPA}`)
const english = 75;
const englishGrade = {
  grade: "A",
  GPA: 4,
};

const math = 85;
const mathGrade = {
  grade: "A+",
  GPA: 5,
};
const globalStudies = 78;
const globalStudiesGrade= {
  grade: "A+",
  GPA: 4,
};
const religion = 85;
const ReligionGrade = {
  grade: "A+",
  GPA: 5,
};
const ICT = 45;
const ICTGrade = {
  grade: "A+",
  GPA: 5,
};
const physics = 81;
const physicsGrade = {
  grade: "A+",
  GPA: 5,
};
const chemistry = 72;
const chemistryGrade = {
  grade: "A",
  GPA: 4,
};
const biology = 84;
const biologyGrade = {
  grade: "A+",
  GPA: 5,
};
const higherMathematics = 86;
const higherMathematicsGrade = {
  grade: "A+",
  GPA: 5,
};

const fourthSubjectBonus = higherMathematicsGrade.GPA - 2;
console.log(fourthSubjectBonus)
const totalGrade = (banglaGrade.GPA + englishGrade.GPA + mathGrade.GPA + globalStudiesGrade.GPA + ReligionGrade.GPA + ICTGrade.GPA + physicsGrade.GPA + chemistryGrade.GPA + biologyGrade.GPA + fourthSubjectBonus)/9;

console.log(totalGrade)
// let grade = "";
// if (totalGrade >= 5) {
//     grade = "A+"
// } 
// else if (totalGrade >= 4 && totalGrade<= 5){
//     grade = "A"
// }
// else if (totalGrade >= 3.5 && totalGrade<= 3.9){
//     grade = "A-"
// }
// else if (totalGrade >= 3 && totalGrade<= 3.49){
//     grade = "B"
// }
// else if (totalGrade >= 2.5 && totalGrade<= 2.99){
//     grade = "C"
// }
// else if (totalGrade >= 2 && totalGrade<= 2.49){
//     grade = "D"
// }
// else{
//     grade = "Fail"
// }
// let obtainPoint = totalPoint
let obtainPoint = totalGrade;
let grade = "";
switch (true) {
  case obtainPoint >= 5:
    grade = "A+";
    break;

  case obtainPoint <= 4.99 && obtainPoint >= 4:
    grade = "A";
    break;
  case 3.5:
    grade = "A-";
    break;
  case 3:
    grade = "B";
    break;
  case 2.5:
    grade = "c";
    break;
  case 2:
    grade = "D";
    break;

  default:
    grade = "Fail";
    break;
}
console.log(grade)

const finalResult = `Grade: ${grade} and GPA: ${totalGrade}`;
console.log(finalResult)