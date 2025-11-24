import TaskList from "./Components/TaskList";
import Taskform from "./Components/Taskform";
import ProgressTracker from "./Components/ProgressTracker";
import { useState ,useEffect} from "react";

export default function App(){
   
const [tasks,setTasks] = useState([]);

const addTask = (task)=>{
    setTasks([...tasks,task]);
}
useEffect(()=>{
  localStorage.setItem("tasks",JSON.stringify(tasks))
});

const updateTask = (updatedTask,index)=>{
     const newTask = [...tasks];
     newTask[index] = updatedTask;
     setTasks(newTask);
}
const deleteTask = (index)=>{
setTasks(tasks.filter((_,i) => i != index));
}
const clear = ()=>{
  setTasks([]);
}
  return(
    <div className="App">
      <header>
      <h1 className="title">Task Focus</h1>
      <p className="tagline">our friendly Task Manager</p>
      </header>
      <Taskform addTask={addTask}/>
      <TaskList tasks={tasks} updateTask={updateTask} deleteTask={deleteTask}/>
      <ProgressTracker tasks={tasks}/>
      {tasks.length>0 && (<button className="clear-btn" onClick={()=> clear()}>Clear All</button>)}
    </div>
  );
}