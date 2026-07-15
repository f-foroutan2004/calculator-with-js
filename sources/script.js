"use strict";

const inputPart = document.querySelector(".input-part");

let number = "";
let firstNum;
let secondNum;
let currentOp;

const userNum = (num) => {
  if (num === "." && number.includes(".")) return;

  if (num === "." && number === "") {
    number = "0";
  }

  number += num;
  inputPart.value = number;
  inputPart.focus();
};

const userOperator = (operator) => {
  if (firstNum !== undefined && number !== "" && currentOp !== undefined) {
    secondNum = parseFloat(number);
    const tempResult = calc(firstNum, secondNum, currentOp);
    firstNum = tempResult;
    number = "";
  } else {
    firstNum = parseFloat(number);
    number = "";
  }
  currentOp = operator;
  inputPart.value = currentOp;
  inputPart.focus();
};

const equal = () => {
  if (firstNum !== undefined && number !== "" && currentOp !== undefined) {
    secondNum = parseFloat(number);
    calc(firstNum, secondNum, currentOp);
  }
  inputPart.focus();
};

const calc = function (num1, num2, operator) {
  let result;
  switch (operator) {
    case "+": {
      result = num1 + num2;
      break;
    }
    case "-": {
      result = num1 - num2;
      break;
    }
    case "*": {
      result = num1 * num2;
      break;
    }
    case "/": {
      if (num2 !== 0) {
        result = num1 / num2;
        break;
      } else {
        inputPart.value = "Error";
        return;
      }
    }
  }
  inputPart.value = `= ${result}`;
  return result;
};

const resetAll = () => {
  number = "";
  firstNum = undefined;
  secondNum = undefined;
  currentOp = undefined;
  inputPart.value = "";
  inputPart.focus();
};

inputPart.addEventListener("keydown", function (e) {
  switch (e.key) {
    case "0":
    case "1":
    case "2":
    case "3":
    case "4":
    case "5":
    case "6":
    case "7":
    case "8":
    case "9":
      e.preventDefault();
      userNum(e.key);
      break;
    case ".":
      e.preventDefault();
      userNum(e.key);
      break;
    case "+":
    case "-":
    case "*":
    case "/":
      e.preventDefault();
      userOperator(e.key);
      break;
    case "Enter":
    case "=":
      e.preventDefault();
      equal();
      break;
    case "Backspace":
      e.preventDefault();
      number = number.slice(0, -1);
      inputPart.value = number;
      return;
    case "Delete":
      resetAll();
      return;
    default:
      //other keys won't work
      e.preventDefault();
      break;
  }
});
