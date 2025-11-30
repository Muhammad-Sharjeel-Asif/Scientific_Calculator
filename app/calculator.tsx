"use client";

import { useState, useEffect } from "react";

const Calculator = () => {
  const [expression, setExpression] = useState("");
  const [display, setDisplay] = useState("0");
  const [showScientific, setShowScientific] = useState(false);

  const evaluateExpression = (expr: string) => {
    try {
      // Replace scientific function names with Math object equivalents
      // Also handle degrees to radians for trig functions
      const sanitizedExpr = expr
        .replace(/sin\(([^)]+)\)/g, "Math.sin((Math.PI/180)*$1)")
        .replace(/cos\(([^)]+)\)/g, "Math.cos((Math.PI/180)*$1)")
        .replace(/tan\(([^)]+)\)/g, "Math.tan((Math.PI/180)*$1)")
        .replace(/log\(([^)]+)\)/g, "Math.log10($1)")
        .replace(/ln\(([^)]+)\)/g, "Math.log($1)")
        .replace(/sqrt\(([^)]+)\)/g, "Math.sqrt($1)")
        .replace(/\^/g, "**");

      const result = new Function(`return ${sanitizedExpr}`)();
      if (result === undefined) {
        return "Error";
      }
      return String(result);
    } catch (error) {
      return "Error";
    }
  };

  const handleButtonClick = (value: string) => {
    if (value === "AC") {
      setExpression("");
      setDisplay("0");
    } else if (value === "=") {
      if (expression) {
        const result = evaluateExpression(expression);
        setDisplay(result);
        setExpression(result === "Error" ? "" : result);
      }
    } else if (value === "<-") {
      setExpression(expression.slice(0, -1));
    } else if (
      ["sin", "cos", "tan", "log", "ln", "sqrt"].includes(value)
    ) {
      setExpression(`${value}(${expression})`);
    } else {
      setExpression(expression + value);
    }
  };

  useEffect(() => {
    if (expression === "") {
      setDisplay("0");
    } else {
      setDisplay(expression);
    }
  }, [expression]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const { key } = event;
      if (/[0-9]|\+|-|\*|\/|\.|\(|\)|\^/.test(key)) {
        handleButtonClick(key);
      } else if (key === "Enter") {
        event.preventDefault(); // prevent default form submission
        handleButtonClick("=");
      } else if (key === "Backspace") {
        handleButtonClick("<-");
      } else if (key === "Escape") {
        handleButtonClick("AC");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [expression]); // Re-add event listener when expression changes to get latest state

  const buttonClasses =
    "w-16 h-16 rounded-full text-white text-2xl flex items-center justify-center transition-colors duration-200";
  const operatorButtonClasses = `${buttonClasses} bg-yellow-500 hover:bg-yellow-600`;
  const digitButtonClasses = `${buttonClasses} bg-gray-700 hover:bg-gray-800`;
  const functionButtonClasses = `${buttonClasses} bg-gray-500 hover:bg-gray-600`;
  const scientificButtonClasses = `${buttonClasses} bg-gray-600 hover:bg-gray-700`;

  return (
    <div className="bg-black p-4 rounded-lg shadow-lg">
      <div className="bg-gray-800 text-white text-5xl text-right p-4 mb-4 rounded-md break-all">
        {display}
      </div>
      <div className={`grid ${showScientific ? "grid-cols-5" : "grid-cols-4"} gap-4`}>
        {showScientific && (
          <div className="grid grid-rows-5 gap-4">
            <button className={scientificButtonClasses} onClick={() => handleButtonClick("sin")}>sin</button>
            <button className={scientificButtonClasses} onClick={() => handleButtonClick("cos")}>cos</button>
            <button className={scientificButtonClasses} onClick={() => handleButtonClick("tan")}>tan</button>
            <button className={scientificButtonClasses} onClick={() => handleButtonClick("log")}>log</button>
            <button className={scientificButtonClasses} onClick={() => handleButtonClick("ln")}>ln</button>
          </div>
        )}
        <div className="grid grid-cols-4 col-span-4 gap-4">
            <button className={functionButtonClasses} onClick={() => setShowScientific(!showScientific)}>Sci</button>
            <button className={functionButtonClasses} onClick={() => handleButtonClick("AC")}>AC</button>
            <button className={functionButtonClasses} onClick={() => handleButtonClick("<-")}>&larr;</button>
            <button className={operatorButtonClasses} onClick={() => handleButtonClick("/")}>/</button>

            <button className={digitButtonClasses} onClick={() => handleButtonClick("7")}>7</button>
            <button className={digitButtonClasses} onClick={() => handleButtonClick("8")}>8</button>
            <button className={digitButtonClasses} onClick={() => handleButtonClick("9")}>9</button>
            <button className={operatorButtonClasses} onClick={() => handleButtonClick("*")}>*</button>

            <button className={digitButtonClasses} onClick={() => handleButtonClick("4")}>4</button>
            <button className={digitButtonClasses} onClick={() => handleButtonClick("5")}>5</button>
            <button className={digitButtonClasses} onClick={() => handleButtonClick("6")}>6</button>
            <button className={operatorButtonClasses} onClick={() => handleButtonClick("-")}>-</button>

            <button className={digitButtonClasses} onClick={() => handleButtonClick("1")}>1</button>
            <button className={digitButtonClasses} onClick={() => handleButtonClick("2")}>2</button>
            <button className={digitButtonClasses} onClick={() => handleButtonClick("3")}>3</button>
            <button className={operatorButtonClasses} onClick={() => handleButtonClick("+")}>+</button>

            <button className={digitButtonClasses} onClick={() => handleButtonClick("0")}>0</button>
            <button className={digitButtonClasses} onClick={() => handleButtonClick("00")}>00</button>
            <button className={digitButtonClasses} onClick={() => handleButtonClick(".")}>.</button>
            <button className={operatorButtonClasses} onClick={() => handleButtonClick("=")}>=</button>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
