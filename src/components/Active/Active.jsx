import React, { useState } from "react";
import "./active.css";
import Task from "../Task/Task";
import { Input } from "antd";

function Active({ onAddTask, tasks, onClickActive }) {
  const [inputValue, setInputValue] = useState("");
  const onChangeActive = (e) => {
    setInputValue(e.target.value);
  };
  function submitHandle() {
    if (inputValue.trim() === "") {
      return;
    } else {
      onAddTask(inputValue);
      setInputValue("");
    }
  }
  const handleEnterClick = () => {
    submitHandle();
  };
  const activeTask = tasks.filter((item) => item.active === true);
  return (
    <div className="active-container">
      <div className="active-add">
        <Input
          onPressEnter={handleEnterClick}
          onChange={onChangeActive}
          size="large"
          className="active-input"
          placeholder="Add detail"
          value={inputValue}
        ></Input>
        <button onClick={submitHandle}>Add</button>
      </div>
      <div className="active-task-container">
        {activeTask.map((item) => (
          <Task
            onClickActive={onClickActive}
            active={item.active}
            detail={item.detail}
            key={item.id}
            id={item.id}
          />
        ))}
      </div>
    </div>
  );
}

export default Active;
