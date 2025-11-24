export default function ProgressTracker({tasks}){
    const completedTask = tasks.filter((t)=> t.completed).length;
    const totalTasks = tasks.length;
    const progress = totalTasks == 0 ? 0 : (completedTask/totalTasks) * 100;
    return(
        <div className="progress-tracker">
            <p>
                {completedTask} of {totalTasks} taks completed
            </p>
            <div className="progress-bar">
                <div className="progress" style={{width:`${progress}%`}}>
                </div>
            </div>     
        </div>
    );
}