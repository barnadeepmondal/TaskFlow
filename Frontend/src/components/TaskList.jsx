
import React, { useState } from "react";
import { Pencil, Trash2, Circle, CircleCheck } from "lucide-react";
import { useDispatch } from "react-redux";

import Edit from "./Edit";
import NoTask from "./NoTask";

import {
  deleteTask,
  toggleComplete,
} from "../redux/todoSlice";

import {
  deleteTodo,
  updateTodo,
} from "../api/todoApi.js";

const TaskList = ({ filteredTask }) => {
  const dispatch = useDispatch();

  const [isOpen, setIsOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDesc, setEditDesc] = useState("");

  const handleToggle = async (todo) => {
    try {
      const res = await updateTodo(todo._id, {
        completed: !todo.completed,
      });

      dispatch(toggleComplete(res.data.updatedTodo));
    } catch (error) {
      console.log(
        error.response?.data?.message || error.message
      );
    }
  };

  const handleDelete = async (todoId) => {
    try {
      await deleteTodo(todoId);
      dispatch(deleteTask(todoId));
    } catch (error) {
      console.log(
        error.response?.data?.message || error.message
      );
    }
  };

  return (
    <>
      <div className="space-y-3">
        {filteredTask?.length > 0 ? (
          filteredTask.map((i) => (
            <div
              key={i._id}
              className="group flex w-full flex-col gap-4 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm transition duration-300 hover:border-neutral-300 hover:shadow-md sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 flex-1 items-start gap-4">

                <button
                  onClick={() => handleToggle(i)}
                  className="mt-1 shrink-0 text-neutral-500 transition hover:text-neutral-900"
                  aria-label={
                    i.completed
                      ? "Mark as pending"
                      : "Mark as completed"
                  }
                >
                  {i.completed ? (
                    <CircleCheck
                      size={22}
                      className="text-neutral-900"
                    />
                  ) : (
                    <Circle size={22} />
                  )}
                </button>

                <div className="min-w-0 flex-1">
                  <h2
                    className={`break-words text-base font-semibold ${
                      i.completed
                        ? "text-neutral-400 line-through"
                        : "text-neutral-900"
                    }`}
                  >
                    {i.title}
                  </h2>

                  {i.description && (
                    <p className="mt-1 break-words text-sm text-neutral-500">
                      {i.description}
                    </p>
                  )}

                  <span
                    className={`mt-2 inline-block rounded-full px-2.5 py-1 text-xs font-medium ${
                      i.completed
                        ? "bg-neutral-200 text-neutral-600"
                        : "bg-neutral-100 text-neutral-700"
                    }`}
                  >
                    {i.completed ? "Completed" : "Pending"}
                  </span>
                </div>
              </div>

              <div className="flex shrink-0 justify-end gap-2">
                <button
                  onClick={() => {
                    setIsOpen(true);
                    setEditId(i._id);
                    setEditTitle(i.title);
                    setEditDesc(i.description);
                  }}
                  className="rounded-xl border border-neutral-200 bg-white p-3 text-neutral-600 transition hover:bg-neutral-100 hover:text-neutral-900"
                  aria-label="Edit task"
                >
                  <Pencil size={17} />
                </button>

                <button
                  onClick={() => handleDelete(i._id)}
                  className="rounded-xl border border-neutral-200 bg-white p-3 text-neutral-600 transition hover:bg-neutral-900 hover:text-white"
                  aria-label="Delete task"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </div>
          ))
        ) : (
          <NoTask />
        )}
      </div>

      <Edit
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        editTitle={editTitle}
        setEditTitle={setEditTitle}
        editDesc={editDesc}
        setEditDesc={setEditDesc}
        editId={editId}
      />
    </>
  );
};

export default TaskList;
