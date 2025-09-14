function absoluteValue(num) {
    return Math.abs(num)
}

function power(x,y) {
    return Math.pow(x,y)
}

function squareRoot(num) {
    return Math.sqrt(num)
}

function maximum(nums) {
    return Math.max(...nums)
}

function minimum(nums) {
    return Math.min(...nums)
}

function randomNumber(min, max) {
  let range = max - min + 1
  return Math.floor(Math.random() * range) + min
}

function round(num, decimalPlaces) {
  let multiplier = Math.pow (10, decimalPlaces)
  return Math.round(num * multiplier) / multiplier
}

console.log('absoluteValue(-45.67): ', absoluteValue(-45.67))
console.log('power(5, 3): ', power(5, 3))
console.log('squareRoot(144): ', squareRoot(144))
console.log('maximum([3, 78, -12, 0.5, 27]): ', maximum([3, 78, -12, 0.5, 27]))
console.log('minimum([3, 78, -12, 0.5, 27]): ', minimum([3, 78, -12, 0.5, 27]))
console.log('randomNumber(1, 50): ', randomNumber(1, 50))
console.log('round(23.67891, 2): ', round(23.67891, 2))


