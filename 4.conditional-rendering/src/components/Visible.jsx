import React from "react";

const Visible = () => {
  const user = { name: "xyz", IsAdmin: true };
  const loading = true;
  return (
    <div>
      {loading && <p>...loading</p>}
      {user.IsAdmin && <p>Welcome Admin</p>}
    </div>
  );
};

export default Visible;
