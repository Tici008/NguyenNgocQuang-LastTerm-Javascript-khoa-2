import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Header from "./components/Header";
import { Routes, Route } from "react-router";
import All from "./components/All/All";
import Active from "./components/Active/Active";
import Completed from "./components/Completed/Completed";

function App() {
  const [task, setTask] = useState([
    { id: 1, detail: "Do your homeworks", active: true },
  ]);
  const handleAddTasks = (taskDetail) => {
    const newTask = {
      detail: taskDetail,
      id: Date.now(),
      active: true,
    };
    setTask((prevTasks) => [...prevTasks, newTask]);
  };
  const handleClickActive = (id) => {
    setTask((prevTask) =>
      prevTask.map((t) => (t.id === id ? { ...t, active: !t.active } : t))
    );
  };
  return (
    <div>
      <Header />
      <Routes>
        <Route
          path=""
          element={
            <All
              onClickActive={handleClickActive}
              tasks={task}
              onAddTask={handleAddTasks}
            />
          }
        ></Route>
        <Route
          path="/active"
          element={
            <Active
              onClickActive={handleClickActive}
              tasks={task}
              onAddTask={handleAddTasks}
            />
          }
        ></Route>
        <Route
          path="/completed"
          element={
            <Completed
              onClickActive={handleClickActive}
              tasks={task}
              onAddTask={handleAddTasks}
            />
          }
        ></Route>
      </Routes>
    </div>
  );
}

export default App;
