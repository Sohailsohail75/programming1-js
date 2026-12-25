


function findWord(words, word) {

  for (let i = 0; i < words.length; i++){
    if (words[i] === word) {
      return words[i]
    }
  }
      return null;
}

module.exports = findWord;
