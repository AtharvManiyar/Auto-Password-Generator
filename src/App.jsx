import { useState, useCallback, useEffect, useRef } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [length, setLength] = useState(8);
  const [number, setNumber] = useState(false);
  const [symbol, setSymbol] = useState(false);
  const [password, setPassword] = useState("");

  //logic to generate password
  const generatePassword = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (number) str += "0123456789";
    if (symbol) str += "!@#$%^&*()_+{}|:<>?-=[];',./`~";

    for (let i = 1; i <= length; i++) {
      const char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setPassword(pass);
  }, [length, number, symbol]);

  //useEffect to call generatePassword whenever length, number, or symbol changes or as soon as website loads
  useEffect(() => {
    generatePassword();
  }, [length, number, symbol, generatePassword]);

  //function to copy password to clipboard
  const copyPasswordToClipboard = () => {
    navigator.clipboard.writeText(password);
    //alert("Password copied to clipboard!");
    passwordRef.current.select();
  };

  const passwordRef = useRef(null);

  return (
    <>
      <div className="bg-gray-700 w-full max-w-md rounded-lg, px-4 py-3 my-8 text-orange-500 shadow-md align-center mx-auto">
        <h1 className="text-3xl font-bold mb-2 text-center">
          Password Generator
        </h1>

        <div className="flex shadow rounded-lg overflow-hidden mb-4">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-1 px-3"
            placeholder="Password"
            readOnly
            ref={passwordRef}
          />
          <button
            className="bg-blue-500 text-white outline-none px-3 py-0.5 shrink-0"
            onClick={copyPasswordToClipboard}
          >
            Copy
          </button>
        </div>

        <div className="flex text-sm gap-x-2">
          <div className="flex items-center gap-x-1">
            <input
              type="range"
              min={8}
              max={20}
              value={length}
              className="cursor-pointer"
              onChange={(e) => setLength(e.target.value)}
            />
            <label htmlFor="length">Length: {length}</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              defaultChecked={number}
              onChange={() => {
                setNumber((prev) => !prev); //calling setNumber with a function to get the previous value and negate it
              }}
            />
            <label htmlFor="number">Number</label>
          </div>

          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              defaultChecked={symbol}
              onChange={() => {
                setSymbol((prev) => !prev);
              }}
            />
            <label htmlFor="number">Symbols</label>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
