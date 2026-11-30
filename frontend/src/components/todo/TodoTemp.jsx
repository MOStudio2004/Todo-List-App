import { useEffect, useState , useMemo } from "react";
import "./Tasks.css";
import checkSound from "../../assets/check.mp3";
import { useContext } from "react";
import { ThemeContext } from "../todo/context/ThemeContext";
function Tasks(){
const { isDarkMode, setIsDarkMode } = useContext(ThemeContext);
const [task , setTask] = useState("");
const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem("tasks");

  return savedTasks ? JSON.parse(savedTasks) : [];
});

useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);
const [filter, setFilter] = useState("all");
const [editingTaskId, setEditingTaskId] = useState(null);
const [editText, setEditText] = useState("");
const filteredTasks = tasks
  .filter(task => {
    if (filter === "completed") return task.isChecked;
    if (filter === "active") return !task.isChecked;
    return true;
  })
  .sort(
    (a, b) => Number(a.isChecked) - Number(b.isChecked)
  );
const completedTasks = useMemo(() => {
  return tasks.filter(task => task.isChecked).length;
},[tasks]) 


const progressPercentage =   tasks.length === 0
    ? 0 : Math.floor((completedTasks / tasks.length) * 100)
const incompleteTasks = tasks.filter(task => !task.isChecked).length;

const addTask = () => {
  if (task.trim().length === 0) {
    return;
  }

  setTasks((prevTasks) => [...prevTasks,{text:task , isChecked:false , id:Date.now()}]);
  setTask("");
};

const toggleTask = (task) => {
  if(!task.isChecked){
    const audio = new Audio(checkSound);
    audio.play();
  }
setTasks(prevTasks => prevTasks.map(currentTask => currentTask === task ? {...currentTask ,  isChecked:!currentTask.isChecked}:currentTask));
};


const deleteCompleted = () => {
  setTasks(prevTasks =>
    prevTasks.filter(task => !task.isChecked)
  );
};

const deleteTask = (id) => {
setTasks(prevTasks => prevTasks.filter(task => task.id !== id))
}

const edittask = (id , text) => {
  setEditingTaskId(id);
  setEditText(text);
}

const saveTask = () => {
  setTasks(prevTasks =>
  prevTasks.map(task =>
    task.id === editingTaskId
      ? { ...task, text: editText }
      : task
  )
);

setEditingTaskId(null);
}

    return(
   <>
    <h1  className="title">Hello, User</h1>
    <p className="subtitle">
  Organize your tasks and get things done
</p>
    <div class="theme-container">
    <button type="button"
      className={`toggle-btn ${isDarkMode ? "on" : ""}`}
      onClick={() => setIsDarkMode(!isDarkMode)}
      aria-label="Toggle dark mode"
      aria-pressed={isDarkMode} id="theme-btn">
        🌙 Dark
    </button>
</div>
<div className="progress-box">
    <h2 className="progress-heading">Your Day is {progressPercentage}% done keep going</h2>
    <p className="progress-para">{completedTasks} out of {tasks.length} tasks done. {progressPercentage === 100 ? "Congrats" : "You are on track!"} </p>
    <p className="percentage">{progressPercentage}%</p>
</div>

<div className="to-do-list">
    <h2 className="list-heading">Tasks</h2>
    <div className="input-container">
    <input value={task} onChange={(e) => setTask(e.target.value)} id="task-input" type="text" placeholder="What do you want to do?" />
    <button onClick={addTask} id="add-task-btn">Add Task+</button>
    </div>
<nav className="filter-nav">
    <button onClick={() => setFilter("all")} id="All" type="button" className="filter-btn" >All</button>
    <button onClick={() => setFilter("active")}  id="Active" className="filter-btn">Incomplete</button>
    <button onClick={() => setFilter("completed")} id="Completed" className="filter-btn" >Completed</button>
</nav>
<ul id="task-list">
  
<div id="controls">
  <div className="task-summary">
    <div className="status">
      <p>
        <i className="fa-solid fa-list-check"></i>
        Incomplete: <span id="task-count">{incompleteTasks}</span>
      </p>
    </div>

    <div className="complete-box">
      <p>
        <i className="fa-solid fa-check"></i>
        Completed: <span id="completed-count">{completedTasks}</span>
      </p>
    </div>
  </div>

  <button onClick={deleteCompleted} type="button" id="delete-complete-btn">
    <i className="fa-solid fa-trash"></i>
    Clear Completed
  </button>
</div>
{filteredTasks.map((task) => (
<li className="task-item" key={task.id}>
  <input
    onChange={() => toggleTask(task)}
    className="task-checkbox"
    type="checkbox"
    checked={task.isChecked}
  />

  {task.id === editingTaskId ? (
    <>
      <input
        value={editText}
        onChange={(e) => setEditText(e.target.value)}
        className="edit-input"
      />

      <button className="edit-btn" onClick={saveTask}>
        Save
      </button>
    </>
  ) : (
    <>
      <span className={`task-text ${task.isChecked ? "completed" : ""}`}>
        {task.text}
      </span>

      <button
        onClick={() => edittask(task.id, task.text)}
        className="edit-btn"
      >
        <i className="fa-solid fa-pencil"></i>
      </button>
    </>
  )}

  <button
    onClick={() => deleteTask(task.id)}
    className="delete-button"
  >
    <i className="fa-solid fa-trash"></i>
  </button>
</li>
))}
</ul>
</div>

</>
    )
}

export default Tasks;
