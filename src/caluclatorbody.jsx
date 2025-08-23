import { RowMaker } from "./row.jsx";
import { ButtonBuilder } from "./button.jsx";
import { useState } from "react";

export function CalculatorBody() {
  const [currStr, setStr] = useState("0");
  const [colour, setColor] = useState("white");
  const [textcolour, settextcolour] = useState("red");

  function appendToString(text) {
    setStr((prevStr) => (prevStr === "0" ? text : prevStr + text));
  }

  // NOTE: The use of eval() is generally discouraged due to security risks.
  // In this simple project, however, it is being used safely since the app
  // does not connect to any external databases or handle sensitive input.

  //

  function evaluate() {
    try {
      const result = eval(currStr);
      const resultStr = result.toString();
      if (resultStr.includes(".")) {
        const newRes = Math.round(result * 100) / 100;
        setStr(newRes);
      } else {
        setStr(eval(currStr));
      }
    } catch {
      setStr("ERROR");
    }
  }

  function clearScreen() {
    setStr("0");
  }

  function power() {
    if (colour === "white") {
      setColor("black");
      setStr("");
      settextcolour("black");
    } else if (colour === "black") {
      setColor("white");
      setStr("0");
      settextcolour("red");
    }
  }

  return (
    <div
      className="calc-body"
      style={{
        width: "400px",
        height: "770px",
        backgroundColor: "black",
        borderRadius: "30px",
        margin: "auto",
        marginTop: "10%",
        display: "grid",
        justifyContent: "center",
      }}
    >
      <div
        id="display"
        style={{
          width: "350px",
          height: "180px",
          backgroundColor: colour,
          marginTop: "20px",
          borderTopLeftRadius: "30px",
          borderTopRightRadius: "30px",
          overflowX: "hidden",
        }}
      >
        <p
          style={{
            top: "116px",
            right: "0px",
            position: "relative",
            fontSize: "32px",
            color: textcolour,
            // backgroundColor: "yellow",
            textAlign: "right",
          }}
        >
          {currStr}
        </p>
      </div>

      <div
        id="button-holder"
        style={{
          width: "350px",
          height: "540px",
          backgroundColor: "hsla(0, 1.30%, 31.00%, 0.43)",
          marginTop: "0px",
        }}
      >
        <RowMaker>
          <ButtonBuilder
            w="60px"
            h="60px"
            r="30px"
            bg="black"
            text="1"
            c="white"
            tp="15px"
            pos="relative"
            func={appendToString}
            // rt="20px"
          />

          <ButtonBuilder
            w="60px"
            h="60px"
            r="30px"
            bg="black"
            text="2"
            c="white"
            tp="15px"
            // rt="20px"
            pos="relative"
            func={appendToString}
          />

          <ButtonBuilder
            w="60px"
            h="60px"
            r="30px"
            bg="black"
            text="3"
            c="white"
            tp="15px"
            pos="relative"
            // rt="20px"
            func={appendToString}
          />

          <ButtonBuilder
            w="60px"
            h="60px"
            r="30px"
            bg="black"
            text="+"
            c="white"
            tp="15px"
            pos="relative"
            right="0px"
            func={appendToString}
          />
        </RowMaker>

        <RowMaker>
          <ButtonBuilder
            w="60px"
            h="60px"
            r="30px"
            bg="black"
            text="4"
            c="white"
            tp="15px"
            pos="relative"
            // rt="20px"
            func={appendToString}
          />

          <ButtonBuilder
            w="60px"
            h="60px"
            r="30px"
            bg="black"
            text="5"
            c="white"
            tp="15px"
            // rt="20px"
            pos="relative"
            func={appendToString}
          />

          <ButtonBuilder
            w="60px"
            h="60px"
            r="30px"
            bg="black"
            text="6"
            c="white"
            tp="15px"
            pos="relative"
            // rt="20px"
            func={appendToString}
          />

          <ButtonBuilder
            w="60px"
            h="60px"
            r="30px"
            bg="black"
            text="-"
            c="white"
            tp="15px"
            pos="relative"
            right="0px"
            func={appendToString}
          />
        </RowMaker>
        <RowMaker>
          <ButtonBuilder
            w="60px"
            h="60px"
            r="30px"
            bg="black"
            text="7"
            c="white"
            tp="15px"
            pos="relative"
            func={appendToString}
            // rt="20px"
          />

          <ButtonBuilder
            w="60px"
            h="60px"
            r="30px"
            bg="black"
            text="8"
            c="white"
            tp="15px"
            // rt="20px"
            pos="relative"
            func={appendToString}
          />

          <ButtonBuilder
            w="60px"
            h="60px"
            r="30px"
            bg="black"
            text="9"
            c="white"
            tp="15px"
            pos="relative"
            // rt="20px"
            func={appendToString}
          />

          <ButtonBuilder
            w="60px"
            h="60px"
            r="30px"
            bg="black"
            text="*"
            c="white"
            tp="15px"
            pos="relative"
            right="0px"
            func={appendToString}
          />
        </RowMaker>

        <RowMaker>
          <ButtonBuilder
            w="60px"
            h="60px"
            r="30px"
            bg="black"
            text="0"
            c="white"
            tp="15px"
            pos="relative"
            // rt="20px"
            func={appendToString}
          />

          <ButtonBuilder
            w="60px"
            h="60px"
            r="30px"
            bg="black"
            text="."
            c="white"
            tp="15px"
            // rt="20px"
            pos="relative"
            func={appendToString}
          />

          <ButtonBuilder
            w="60px"
            h="60px"
            r="30px"
            bg="black"
            text="/"
            c="white"
            tp="15px"
            pos="relative"
            // rt="20px"
            func={appendToString}
          />

          <ButtonBuilder
            w="60px"
            h="60px"
            r="30px"
            bg="black"
            text="="
            c="white"
            tp="15px"
            pos="relative"
            right="0px"
            func={evaluate}
          />
        </RowMaker>
        <RowMaker>
          <ButtonBuilder
            w="60px"
            h="60px"
            r="30px"
            bg="black"
            text="C"
            c="white"
            tp="15px"
            pos="relative"
            right="-192px"
            func={clearScreen}
          />

          <ButtonBuilder
            w="60px"
            h="60px"
            r="30px"
            bg="red"
            text="P"
            c="white"
            tp="15px"
            pos="relative"
            // right="195px"
            func={power}
          />
        </RowMaker>
      </div>
    </div>
  );
}
