import React from "react";

const Level1 = (data) => {
  return (
    <>
      <p>Username :{data.username}</p>
      <p>Age :{data.age}</p>
    </>
  );
};

// or destructer the props same code example below
// const Level1 = ({ username, age }) => {
//   return (
//     <>
//       <p>Username :{username}</p>
//       <p>Age :{age}</p>
//     </>
//   );
// };

export default Level1;
