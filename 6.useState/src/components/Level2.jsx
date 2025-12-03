import React, { useState } from "react";

const Level2 = () => {
  const [friends, setFriends] = useState(["alex", "john", "zoe"]);

  const AddOneFriend = () => {
    setFriends([...friends, "Mohseen"]);
  };

  const RemoveFriend = () => {
    setFriends(friends.filter((f) => f !== "zoe"));
  };

  return (
    <div style={{ padding: "1rem", listStyle: "none" }}>
      {friends.map((f) => {
        return <li key={f}>{f}</li>;
      })}
      <button onClick={AddOneFriend}>Add new Friend</button>
      <button onClick={RemoveFriend}>Remove Friend</button>
    </div>
  );
};

export default Level2;
