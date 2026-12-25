

function occurrence(word, letter) {
    let count = 0

for (let i = 0; i < word.length; i++){
  if(word[i].toLowerCase() === letter.toLowerCase()){
    count ++;
  }
}
 return count;
}

module.exports = occurrence;
