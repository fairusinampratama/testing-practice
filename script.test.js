const {
  capitalize,
  reverseString,
  calculator,
  caesarCipher,
  analyzeArray,
} = require("./script");

test("capitalize first character", () => {
  expect(capitalize("hello")).toBe("Hello");
  expect(capitalize("javascript")).toBe("Javascript");
  expect(capitalize("a")).toBe("A");
});

test("reverse string", () => {
  expect(reverseString("hello")).toBe("olleh");
  expect(reverseString("block")).toBe("kcolb");
});

describe("calculator", () => {
  test("adds two numbers", () => {
    expect(calculator.add(2, 3)).toBe(5);
  });

  test("subtracts two numbers", () => {
    expect(calculator.subtract(10, 3)).toBe(7);
  });

  test("multiplies two numbers", () => {
    expect(calculator.multiply(2, 3)).toBe(6);
  });

  test("divides two numbers", () => {
    expect(calculator.divides(6, 2)).toBe(3);
  });
});

test("caesar cipher", () => {
  expect(caesarCipher("xyz", 3)).toBe("abc");
  expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
  expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});

test("analyze array", () => {
  expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
    average: 4,
    min: 1,
    max: 8,
    length: 6,
  });
});
