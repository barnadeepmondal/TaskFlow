
import React, { useState, useEffect } from "react";
import Card from "../components/Card";
import Taskform from "../components/Taskform";
import TaskList from "../components/TaskList";
import FilterBar from "../components/FilterBar";

import {
  NotepadText,
  ClockArrowDown,
  CircleCheckBig,
  LogOut,
  LayoutDashboard,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  ListTodo,
  Sparkles,
} from "lucide-react";

import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  logoutUser,
  setLoading as setAuthLoading,
} from "../redux/authSlice.js";

import {
  setTodos,
  setLoading,
  setError,
} from "../redux/todoSlice.js";

import { getAllTodos } from "../api/todoApi.js";
import { logout } from "../api/authApi.js";

const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { todos: todosFromStore, filter } = useSelector(
    (state) => state.todo
  );

  // Always keep todos as an array
  const todos = Array.isArray(todosFromStore)
    ? todosFromStore
    : [];

  const { loading: authLoading, user } = useSelector(
    (state) => state.auth
  );

  const today = new Date();

  const [currentMonth, setCurrentMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const [selectedDate, setSelectedDate] = useState(today);

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        dispatch(setLoading(true));

        const res = await getAllTodos();
        const fetchedTodos = res?.data?.todos;

        dispatch(
          setTodos(Array.isArray(fetchedTodos) ? fetchedTodos : [])
        );
      } catch (error) {
        dispatch(
          setError(error.response?.data?.message || error.message)
        );
      } finally {
        dispatch(setLoading(false));
      }
    };

    fetchTodos();
  }, [dispatch]);

  const handleLogout = async () => {
    dispatch(setAuthLoading(true));

    try {
      await logout();
      dispatch(logoutUser());
      dispatch(setTodos([]));
      navigate("/login");
    } catch (error) {
      dispatch(
        setError(error.response?.data?.message || error.message)
      );
    } finally {
      dispatch(setAuthLoading(false));
    }
  };

  const completedTasks = todos.filter(
    (todo) => todo.completed
  ).length;

  const pendingTasks = todos.filter(
    (todo) => !todo.completed
  ).length;

  const filteredTask =
    filter === "completed"
      ? todos.filter((todo) => todo.completed)
      : filter === "pending"
      ? todos.filter((todo) => !todo.completed)
      : todos;

  const firstDay = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth(),
    1
  ).getDay();

  const daysInMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth() + 1,
    0
  ).getDate();

  const monthName = currentMonth.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const greeting =
    today.getHours() < 12
      ? "Good morning"
      : today.getHours() < 17
      ? "Good afternoon"
      : "Good evening";

  const firstName = user?.name?.split(" ")[0] || "there";

  const isSameDay = (date1, date2) =>
    date1.getDate() === date2.getDate() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getFullYear() === date2.getFullYear();

  const changeMonth = (amount) => {
    setCurrentMonth(
      new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth() + amount,
        1
      )
    );
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900 lg:flex">
      {/* SIDEBAR */}
      <aside className="w-full border-b border-neutral-200 bg-white px-5 py-5 lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:w-64 lg:flex-col lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between lg:block">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-neutral-900 text-white">
              <ListTodo size={23} />
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-wide text-neutral-900">
                TaskFlow
              </h1>
              <p className="text-xs text-neutral-500">
                Organize your day
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            disabled={authLoading}
            className="flex items-center gap-2 rounded-xl border border-neutral-200 px-3 py-2 text-sm text-neutral-700 transition hover:bg-neutral-100 lg:hidden"
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>

        <div className="mt-9 hidden lg:block">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-neutral-400">
            Workspace
          </p>

          <button className="flex w-full items-center gap-3 rounded-xl bg-neutral-900 px-4 py-3 text-left font-medium text-white">
            <LayoutDashboard size={19} />
            Dashboard
          </button>

          <button
            onClick={() =>
              document.getElementById("tasks-section")?.scrollIntoView({
                behavior: "smooth",
              })
            }
            className="mt-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-neutral-600 transition hover:bg-neutral-100 hover:text-neutral-900"
          >
            <ListTodo size={19} />
            My Tasks
          </button>

          {user?.role === "admin" && (
            <button
              onClick={() => navigate("/admin")}
              className="mt-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-neutral-600 transition hover:bg-neutral-100 hover:text-neutral-900"
            >
              <Sparkles size={19} />
              Admin Panel
            </button>
          )}
        </div>

        <div className="mt-auto hidden lg:block">
          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4">
            <Sparkles className="mb-3 text-neutral-700" size={22} />
            <p className="font-semibold text-neutral-900">
              Stay productive!
            </p>
            <p className="mt-1 text-xs leading-5 text-neutral-500">
              Small steps every day lead to big achievements.
            </p>
          </div>

          <button
            onClick={handleLogout}
            disabled={authLoading}
            className="mt-5 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-neutral-600 transition hover:bg-neutral-100 hover:text-neutral-900 disabled:opacity-50"
          >
            <LogOut size={19} />
            {authLoading ? "Logging out..." : "Logout"}
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:ml-64 lg:px-9 lg:py-8">
        {/* GREETING */}
        <section className="mb-8">
          <p className="text-sm font-medium text-neutral-500">
            {today.toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </p>

          <h2 className="mt-2 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
            {greeting}, {firstName}!
          </h2>

          <p className="mt-2 text-neutral-500">
            Here's what's happening with your tasks today.
          </p>
        </section>

        {/* CALENDAR AND OVERVIEW */}
        <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_340px]">
          {/* LEFT SIDE */}
          <div className="min-w-0">
            {/* STAT CARDS */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Card
                title="Total Tasks"
                count={todos.length}
                para="All your tasks"
                icon={<NotepadText size={21} />}
                color="purple"
              />

              <Card
                title="Completed"
                count={completedTasks}
                para="Tasks finished"
                icon={<CircleCheckBig size={21} />}
                color="purple"
              />

              <Card
                title="Pending"
                count={pendingTasks}
                para="Tasks remaining"
                icon={<ClockArrowDown size={21} />}
                color="purple"
              />
            </div>

            {/* TASK CREATION */}
            <div className="mt-7 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-neutral-900">
                  Create a new task
                </h3>
                <p className="mt-1 text-sm text-neutral-500">
                  Add something you want to accomplish.
                </p>
              </div>

              <Taskform />
            </div>
          </div>

          {/* CALENDAR */}
          <div className="h-fit rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CalendarDays className="text-neutral-700" size={20} />
                <h3 className="font-semibold text-neutral-900">
                  Calendar
                </h3>
              </div>

              <div className="flex gap-1">
                <button
                  onClick={() => changeMonth(-1)}
                  className="rounded-lg p-2 text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-900"
                  aria-label="Previous month"
                >
                  <ChevronLeft size={18} />
                </button>

                <button
                  onClick={() => changeMonth(1)}
                  className="rounded-lg p-2 text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-900"
                  aria-label="Next month"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            <p className="mb-5 text-center font-semibold text-neutral-800">
              {monthName}
            </p>

            <div className="mb-3 grid grid-cols-7 text-center text-xs font-medium text-neutral-400">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                (day) => (
                  <div key={day}>{day}</div>
                )
              )}
            </div>

            <div className="grid grid-cols-7 gap-y-2 text-center">
              {Array.from({ length: firstDay }).map((_, index) => (
                <div key={`blank-${index}`} />
              ))}

              {Array.from({ length: daysInMonth }, (_, index) => {
                const day = index + 1;

                const date = new Date(
                  currentMonth.getFullYear(),
                  currentMonth.getMonth(),
                  day
                );

                const selected = isSameDay(date, selectedDate);
                const isToday = isSameDay(date, today);

                return (
                  <button
                    key={day}
                    onClick={() => setSelectedDate(date)}
                    className={`mx-auto flex h-9 w-9 items-center justify-center rounded-xl text-sm transition ${
                      selected
                        ? "bg-neutral-900 font-bold text-white"
                        : isToday
                        ? "border border-neutral-900 font-semibold text-neutral-900"
                        : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 rounded-xl border border-neutral-200 bg-neutral-50 p-3">
              <p className="text-xs text-neutral-500">
                Selected date
              </p>
              <p className="mt-1 text-sm font-semibold text-neutral-800">
                {selectedDate.toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>
        </section>

        {/* TASKS SECTION */}
        <section id="tasks-section" className="mt-9">
          <div className="mb-5">
            <h3 className="text-xl font-bold text-neutral-900">
              My Tasks
            </h3>
            <p className="mt-1 text-sm text-neutral-500">
              Manage and track your daily activities.
            </p>
          </div>

          <FilterBar
            totalTasks={todos}
            completedTasks={completedTasks}
            pendingTasks={pendingTasks}
          />

          <div className="mt-5 max-h-[550px] overflow-y-auto pr-1">
            <TaskList filteredTask={filteredTask} />
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;
