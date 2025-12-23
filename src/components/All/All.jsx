import React, { useState } from "react";
import "./All.css";
import Task from "../Task/Task";
import { Input } from "antd";

function All({ tasks, onAddTask, onClickActive }) {
  const [inputValue, setInputValue] = useState("");
  const onChangeAll = (e) => {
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
  return (
    <div className="all-container">
      <div className="all-add">
        <Input
          onPressEnter={handleEnterClick}
          onChange={onChangeAll}
          size="large"
          className="all-input"
          value={inputValue}
          placeholder="Add detail"
        ></Input>
        <button onClick={submitHandle}>Add</button>
      </div>
      <div className="all-task-container">
        {tasks.map((item) => (
          <Task
            onClickActive={onClickActive}
            key={item.id}
            detail={item.detail}
            active={item.active}
            id={item.id}
          />
        ))}
      </div>
    </div>
  );
}

export default All;
