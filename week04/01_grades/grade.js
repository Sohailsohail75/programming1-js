

function yourGrade(mark) {

  if (mark < 0 || mark > 100){
      return 'I';
  } else if (mark >= 85) {
      return 'A';
  } else if (mark >= 75) {
      return 'B';
  } else if (mark >= 65) {
      return 'C';
  } else if (mark >= 50) {
      return 'D';
  } else {
      return 'F'
  }

}

module.exports = yourGrade;
