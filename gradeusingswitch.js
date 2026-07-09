let marks = 85;
let grade;
switch (true) {
    case (marks >= 90):
    grade = " A";
    break;
    case (marks >= 80):
    grade = "B";
    break;
    case (marks >=70):
    grade = "c";
    break;
    case (marks >= 60):
    grade = " D ";
    break;
    default:
    grade = "F";
    break;
}
console.log("Grade Is " +grade);