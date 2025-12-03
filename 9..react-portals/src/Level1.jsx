import React from "react";
import { createPortal } from "react-dom";

const Level1 = () => {
  return createPortal(
    <div>I am outside the root id of html</div>,
    document.querySelector("#react-portal")
  );
};

export default Level1;
