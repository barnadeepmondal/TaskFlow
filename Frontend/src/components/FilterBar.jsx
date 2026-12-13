
import React, { useState } from "react";
import {
  Menu,
  List,
  CircleCheck,
  ClockArrowUp,
  Trash2,
  ChevronDown,
} from "lucide-react";

import { useDispatch, useSelector } from "react-redux";

import {
  deleteAll,
  setFilter,
  setError,
} from "../redux/todoSlice";

import { deleteAllTodos } from "../api/todoApi";

const FilterBar = () => {
  const dispatch = useDispatch();

  const { filter, todos } = useSelector(
    (state) => state.todo
  );

  const [menuOpen, setMenuOpen] = useState(false);

  const handleDeleteAll = async () => {
    if (todos.length === 0) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete all tasks?"
    );

    if (!confirmed) return;

    try {
      await deleteAllTodos();
      dispatch(deleteAll());
    } catch (error) {
      dispatch(
        setError(
          error.response?.data?.message || error.message
        )
      );
    }
  };

  const filters = [
    {
      id: "all",
      label: "All Tasks",
      icon: <List size={17} />,
    },
    {
      id: "completed",
      label: "Completed",
      icon: <CircleCheck size={17} />,
    },
    {
      id: "pending",
      label: "Pending",
      icon: <ClockArrowUp size={17} />,
    },
  ];

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

      {/* DESKTOP FILTERS */}
      <div className="hidden flex-wrap items-center gap-2 sm:flex">
        {filters.map((item) => (
          <button
            key={item.id}
            onClick={() => dispatch(setFilter(item.id))}
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
              filter === item.id
                ? "bg-neutral-900 text-white"
                : "border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-100"
            }`}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </div>

      {/* MOBILE FILTER */}
      <div className="relative sm:hidden">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex w-full items-center justify-between rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-700"
        >
          <span className="flex items-center gap-2">
            <Menu size={17} />
            {filters.find((item) => item.id === filter)?.label || "All Tasks"}
          </span>

          <ChevronDown size={17} />
        </button>

        {menuOpen && (
          <div className="absolute left-0 top-full z-20 mt-2 w-full rounded-xl border border-neutral-200 bg-white p-2 shadow-lg">
            {filters.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  dispatch(setFilter(item.id));
                  setMenuOpen(false);
                }}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm text-neutral-700 hover:bg-neutral-100"
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* CLEAR ALL */}
      <button
        onClick={handleDeleteAll}
        className="flex items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-sm font-medium text-neutral-600 transition hover:border-neutral-400 hover:bg-neutral-100 hover:text-neutral-900"
      >
        <Trash2 size={17} />
        Clear All
      </button>

    </div>
  );
};

export default FilterBar;
