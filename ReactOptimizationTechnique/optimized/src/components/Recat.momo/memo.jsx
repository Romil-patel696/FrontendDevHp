import React from 'react';

const Button = React.memo(({ onClick, children }) => {
  console.log("Button re-rendered");
  return <button onClick={onClick}>{children}</button>;
});

export default Button;


// import React from 'react';

// const MyComponent = React.memo(({ name }) => {
//   console.log('Rendering MyComponent');
//   return <div>{name}</div>;
// });

// export default MyComponent;
