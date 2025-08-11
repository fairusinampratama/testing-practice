function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function reverseString(str) {
  let newStr = "";
  for (let i = str.length - 1; i >= 0; i--) {
    newStr += str.charAt(i);
  }
  return newStr;
}

const calculator = {
  add(num1, num2) {
    return num1 + num2;
  },

  subtract(num1, num2) {
    return num1 - num2;
  },

  multiply(num1, num2) {
    return num1 * num2;
  },

  divides(num1, num2) {
    return num1 / num2;
  },
};

function caesarCipher(str, shift) {
  let newStr = "";
  for (let i = 0; i < str.length; i++) {
    const code = str.charAt(i).charCodeAt(0);
    // Uppercase A-Z
    if (code >= 65 && code <= 90) {
      newStr += String.fromCharCode(((code - 65 + shift) % 26) + 65);
      // Lowercase a-z
    } else if (code >= 97 && code <= 122) {
      newStr += String.fromCharCode(((code - 97 + shift) % 26) + 97);
      // Non-alphabetic characters
    } else {
      newStr += str.charAt(i);
    }
  }

  return newStr;
}

function analyzeArray(array) {
  let sum = 0;
  let min = array[0];
  let max = array[0];
  for (let i = 0; i < array.length; i++) {
    sum += array[i];

    if (array[i] < min) {
      min = array[i];
    }

    if (array[i] > max) {
      max = array[i];
    }
  }
  const average = sum / array.length;

  return {
    average: average,
    min: min,
    max: max,
    length: array.length,
  };
}

module.exports = {
  capitalize,
  reverseString,
  calculator,
  caesarCipher,
  analyzeArray,
};
