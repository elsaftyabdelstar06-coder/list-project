import { useState } from "react";

export default function List() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;

    setTasks([...tasks, task]);
    setTask("");
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center"  style={{fontFamily: 'Fraunces'}}>
      <div className="w-[700px] bg-white rounded-3xl shadow-lg p-8">
        <h1 className="text-5xl font-bold text-center mb-8 text-[#d504c4]">
          To Do List
        </h1>

        <div className="flex gap-4 mb-8">
          <input
            type="text"
            placeholder="Add a new task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="flex-1 border-2 border-gray-300 rounded-2xl px-5 py-4 text-xl outline-none"
          />

          <button
            onClick={addTask}
            className="bg-blue-500 text-white px-8 py-4 rounded-2xl text-xl font-semibold hover:bg-blue-600"
          >
            Add
          </button>
        </div>

        <div className="space-y-4">
          {tasks.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between bg-gray-50 p-5 rounded-2xl shadow-sm"
            >
              <div className="flex items-center gap-4">
                <input type="checkbox" className="w-6 h-6" />
                <span className="text-2xl">{item}</span>
              </div>

              <button
                onClick={() => deleteTask(index)}
                className="bg-red-500 text-white p-3 rounded-xl hover:bg-red-600"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
	<path d="M0 0h24v24H0z" fill="none" />
	<path fill="currentColor" d="M16 9v10H8V9zm-1.5-6h-5l-1 1H5v2h14V4h-3.5zM18 7H6v12c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2z" />
</svg>

              </button>
              
            </div>
          ))}
        </div>

        <div className="mt-8 text-gray-500 text-lg">
          {tasks.length} Tasks
        </div>
      </div>
    </div>
  );
}

