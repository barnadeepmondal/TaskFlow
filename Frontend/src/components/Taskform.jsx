
import React, { useState } from "react";
import { Plus, StickyNote, List } from "lucide-react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/todoSlice";
import { addTodo } from "../api/todoApi";

const Taskform = () => {
  const dispatch = useDispatch();

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Please enter a task title.");
      return;
    }

    try {
      setError("");

      const res = await addTodo(title, desc);

      dispatch(addTask(res.data.todo));

      setTitle("");
      setDesc("");
    } catch (error) {
      setError(
        error.response?.data?.message || "Unable to add task."
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      <div>
        <label className="mb-2 flex items-center gap-2 text-sm font-medium text-neutral-700">
          <List size={16} />
          Task Title
        </label>

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What do you need to do?"
          className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-500 focus:ring-2 focus:ring-neutral-100"
        />
      </div>

      <div>
        <label className="mb-2 flex items-center gap-2 text-sm font-medium text-neutral-700">
          <StickyNote size={16} />
          Description
        </label>

        <textarea
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          placeholder="Add some details about this task..."
          rows="3"
          className="w-full resize-none rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-500 focus:ring-2 focus:ring-neutral-100"
        />
      </div>

      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}

      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-neutral-700 sm:w-auto"
      >
        <Plus size={18} />
        Add Task
      </button>

    </form>
  );
};

export default Taskform;
