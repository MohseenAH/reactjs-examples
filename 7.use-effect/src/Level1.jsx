import { useEffect } from "react";

export default function LevelOne() {
  useEffect(() => {
    console.log("Component rendered!");
  });

  return <h1>Level 1: useEffect runs on every render</h1>;
}
