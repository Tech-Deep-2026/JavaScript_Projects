import React, { useMemo, useState } from "react";

function App() {
  const [number, setNumber] = useState(0);
  const [count, setCount] = useState(0);

  const calculation = useMemo(() => {
    console.log("Calculating...");
    return number * 2;
  }, [number]);

  return (
    <>
      <h2>Calculation: {calculation}</h2>

      <button onClick={() => setNumber(number + 1)}>
        Change Number
      </button>

      <button onClick={() => setCount(count + 1)}>
        Change Count: {count}
      </button>
    </>
  );
}