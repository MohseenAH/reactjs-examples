import React from "react";
import { createPortal } from "react-dom";

const Level2 = ({ message }) => {
  const portalRoot = document.getElementById("react-portal");
  return createPortal(<div>{message}</div>, portalRoot);
};

export default Level2;
