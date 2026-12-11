import React, { useState } from 'react';

const App = () => {
  const [left, setLeft] = useState(0);
  const [right, setRight] = useState(0);
  const [right2, setRight2] = useState(0);
  const [result, setResult] = useState(0);
 const [checked, setChecked] = useState(['left', 'right', 'right2']);

  const handleCalculate = () => {
    setResult(left + right + right2);
  };

  return (
    <div>
      <input type="checkbox" checked={true}/>
      <input
        type="number"
        value={left}
        onChange={(e) => setLeft(Number(e.target.value))}
      />
        <input type="checkbox" checked={true}/>
      <input
        type="number"
        value={right}
        onChange={(e) => setRight(Number(e.target.value))}
      />
    <input type="checkbox" checked={true}/>
      <input type="number" value={right2} onChange={(e)=> setRight2(Number(e.target.value))}/>
      
      <input type="number" disabled value={result} />

      <button type="button" onClick={handleCalculate}>
        계산
      </button>
    </div>
  );
};

export default App;