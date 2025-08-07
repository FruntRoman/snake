import React from "react";

type ControlsProps = {
  onDirectionChange: (dir: { x: number; y: number }) => void;
};

const Controls: React.FC<ControlsProps> = ({ onDirectionChange }) => {
  return (
    <div
      style={{
        marginTop: "1rem",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "10px",
      }}
    >
      <button onClick={() => onDirectionChange({ x: 0, y: -1 })}>⬆️</button>
      <div style={{ display: "flex", gap: "10px" }}>
        <button onClick={() => onDirectionChange({ x: -1, y: 0 })}>⬅️</button>
        <button onClick={() => onDirectionChange({ x: 1, y: 0 })}>➡️</button>
      </div>
      <button onClick={() => onDirectionChange({ x: 0, y: 1 })}>⬇️</button>
    </div>
  );
};

export default Controls;
