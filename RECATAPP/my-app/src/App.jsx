import React, { useState, useEffect } from 'react';

function App() {
  const [data, setData] = useState(10);

  useEffect(() => {
    setData(data+1);
    setData(data+1);
    setData(data+1);
    setData(data+1);
    setData(data+1);
  }, []); 

  return (
    <div>
      <div>{data}</div>
    </div>
  );
}

export default App;
