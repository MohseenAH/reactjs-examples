import React from "react";

// const Level2 = ({ second }) => {
//   return (
//     <div>
//       <p>Name :{second.name}</p>
//       <p>Age :{second.age}</p>
//     </div>
//   );
// };

const Level2 = ({ second: { name, age } }) => {
  return (
    <div>
      <p>Name :{name}</p>
      <p>Age: {age}</p>
    </div>
  );
};

export default Level2;
