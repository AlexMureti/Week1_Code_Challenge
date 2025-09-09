//Challenge 1: Student Grade Generator (Toy Problem)
//Write a program that prompts the user to input student marks. The input should be between 0 and 100. Then output the correct grade: 
//A > 79, B - 60 to 79, C -  49 to 59, D - 40 to 49, E - less 40.


// Challenge 1: Student Grade Generator

function gradeGenerator(marks) {
  // Convert input to number just in case it's a string
  marks = (marks);

  if (marks > 100 || marks < 0) {
    return "Invalid marks!";
  } else if (marks > 79) {
    return "Grade: A";
  } else if (marks >= 60) {
    return "Grade: B";
  } else if (marks >= 49) {
    return "Grade: C";
  } else if (marks >= 40) {
    return "Grade: D";
  } else {
    return "Grade: E";
  }
}
//test
console.log(gradeGenerator(80));