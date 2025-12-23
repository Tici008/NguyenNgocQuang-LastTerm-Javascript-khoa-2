import React, { useState } from "react";
import "./Task.css";
import { Checkbox } from "antd";

function Task({ detail, active, onClickActive, id }) {
  const onChange = () => {
    onClickActive(id);
  };

  return (
    <div className="task-container">
      <Checkbox checked={!active} onChange={onChange}>
        <span
          style={{ textDecoration: active ? "none" : "line-through" }}
          className="nigga"
        >
          {" "}
          {detail}
        </span>
      </Checkbox>
    </div>
  );
}

export default Task;
