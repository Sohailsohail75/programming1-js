function getLargest(a, b) {
  let numA = parseInt(a);
  let numB = parseInt(b);

  if (numA > numB) {
    return `${numA} is the largest`;
  }

  if (numB > numA) {
    return `${numB} is the largest`;
  }  
return `${numA} is the largest but both are the same`;
}

module.exports = getLargest;

