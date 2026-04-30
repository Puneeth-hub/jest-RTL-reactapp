import React, {useState} from 'react';

function App() { 
  const [count, setCount] = useState(0); 

  return (
    <div>
      <h2>Counter : {count}</h2>
      <button onClick={(e) => setCount(prev => prev +1)}>Incrase</button>
      <button onClick={(e) => setCount(prev => prev -1)}>DeIncrase</button> 
      <button onClick={(e) => setCount(0)}>Resets</button>
    </div>
  );
}

export default App;
