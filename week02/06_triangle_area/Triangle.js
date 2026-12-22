

function triangleArea(base, height) {
  let area = (base * height) / 2;
  let rounded = area.toFixed(2);
  return parseFloat(rounded);
}
  // return parseFloat(((base * height) / 2).toFixed(2));



module.exports = triangleArea;
