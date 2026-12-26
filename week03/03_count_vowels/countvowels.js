

function countVowels(line) {
  let counts = [0, 0, 0, 0, 0]
  let lower = line.toLowerCase();

  for (let i = 0; i < lower.length; i++) {
    let letter = lower[i];

    if (letter === 'a') {
        counts[0]++;
    } else if (letter === 'e') {
        counts[1]++;
    } else if (letter === 'i') {
        counts[2]++;        
    } else if (letter === 'o') {
        counts[3]++;
    } else if (letter === 'u') {
        counts[4]++;
    }
  }
  return counts;
}

module.exports = {
  countVowels
}
