"use client";
import React, { useState } from "react";

const AddTask = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("low");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log(title,description,dueDate,priority)
    setTitle("")
    setDescription("")
    setDueDate("")
    setPriority("low")
  };
  return (
    <div className="flex items-center justify-center mt-24">
      <div className="bg-orange-300 rounded-2xl shadow-lg p-6 min-h-[300px] max-h-[80vh] w-full max-w-md mx-auto flex flex-col justify-center items-center">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 w-full items-center"
        >
          <h1 className="text-2xl text-center w-full">Add a task</h1>
          <input
            required
            value={title}
            type="text"
            placeholder="Enter a task name"
            className="p-2 rounded-3xl border-2 w-full text-center"
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
          value={description}
            className="p-2 rounded-3xl border-2  w-full text-center"
            placeholder="Describe the task"
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
          <div className="flex items-center justify-center gap-3">
            <input
            value={dueDate}
              type="date"
              className="border-2  rounded-3xl"
              onChange={(e) => setDueDate(e.target.value)}
            />
            <select
              className="border-2 rounded-2xl"
              value={priority}
              onChange={(e) => setPriority(e.target.value as "low" |"medium"| "high")}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <button className="bg-amber-50 border-2 w-full rounded-3xl p-2 mt-2" >
            Save task
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddTask;
