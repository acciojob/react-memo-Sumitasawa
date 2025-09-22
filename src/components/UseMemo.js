import React, { useMemo } from "react";

function expensiveCalculation(num) {
  console.log("Running expensive calculation...");
  for (let i = 0; i < 1000000000; i++) {} // heavy loop
  return num;
}

function UseMemoExample({ count }) {
  const calculation = useMemo(() => expensiveCalculation(count), [count]);

  return (
    <div>
      <h2>Expensive Calculation</h2>
      <p>{calculation}</p>
    </div>
  );
}

export default UseMemoExample;
