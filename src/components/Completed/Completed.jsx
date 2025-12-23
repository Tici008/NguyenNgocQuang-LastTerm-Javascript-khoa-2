import React, { useState } from "react";
import "./Completed.css";
import Task from "../Task/Task";
import { Input } from "antd";

function Completed({ onAddTask, tasks, onClickActive }) {
  const [inputValue, setInputValue] = useState("");
  const onChangeComplete = (e) => {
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
  const completeTask = tasks.filter((item) => item.active === false);
  return (
    <div className="complete-container">
      <div className="complete-add">
        <Input
          onPressEnter={handleEnterClick}
          onChange={onChangeComplete}
          size="large"
          className="complete-input"
          placeholder="Add detail"
          value={inputValue}
        ></Input>
        <button onClick={submitHandle}>Add</button>
      </div>
      <div className="complete-task-container">
        {completeTask.map((item) => (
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

export default Completed;
