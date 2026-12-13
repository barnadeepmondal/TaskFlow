
import React from "react";
import { X, Pencil } from "lucide-react";
import { useDispatch } from "react-redux";

import { editTask } from "../redux/todoSlice";
import { updateTodo } from "../api/todoApi";

const Edit = ({
  isOpen,
  setIsOpen,
  editTitle,
  setEditTitle,
  editDesc,
  setEditDesc,
  editId,
}) => {
  const dispatch = useDispatch();

  if (!isOpen) return null;

  const handleEdit = async () => {
    if (!editTitle.trim() || !editDesc.trim()) {
      return;
    }

    try {
      const res = await updateTodo(editId, {
        title: editTitle,
        description: editDesc,
      });

      dispatch(editTask(res.data.updatedTodo));

      setIsOpen(false);
    } catch (error) {
      console.log(
        error.response?.data?.message || error.message
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 backdrop-blur-sm">

      <div className="relative w-full max-w-lg rounded-2xl border border-neutral-200 bg-white p-5 shadow-2xl sm:p-7">

        <button
          onClick={() => setIsOpen(false)}
          className="absolute right-5 top-5 rounded-lg p-2 text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-900"
          aria-label="Close edit window"
        >
          <X size={21} />
        </button>

        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-neutral-100 text-neutral-800">
            <Pencil size={20} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-neutral-900">
              Edit Task
            </h2>
            <p className="mt-1 text-sm text-neutral-500">
              Update your task details.
            </p>
          </div>
        </div>

        <div className="space-y-4">

          <div>
            <label className="mb-2 block text-sm font-medium text-neutral-700">
              Task Title
            </label>

            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              placeholder="Enter task title"
              className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-500 focus:ring-2 focus:ring-neutral-100"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-neutral-700">
              Description
            </label>

            <textarea
              value={editDesc}
              onChange={(e) => setEditDesc(e.target.value)}
              placeholder="Enter task description"
              rows="4"
              className="w-full resize-none rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-500 focus:ring-2 focus:ring-neutral-100"
            />
          </div>

        </div>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

          <button
            onClick={() => setIsOpen(false)}
            className="rounded-xl border border-neutral-200 bg-white px-5 py-3 text-sm font-semibold text-neutral-700 transition hover:bg-neutral-100"
          >
            Cancel
          </button>

          <button
            onClick={handleEdit}
            className="rounded-xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-neutral-700"
          >
            Save Changes
          </button>

        </div>
      </div>
    </div>
  );
};

export default Edit;
