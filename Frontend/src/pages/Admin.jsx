
import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Users,
  Search,
  LogOut,
  ShieldCheck,
  Trash2,
  Mail,
  User,
  LayoutDashboard,
  Settings,
} from "lucide-react";

import AdminTaskTable from "../components/admin/AdminTaskTable";
import { useNavigate } from "react-router-dom";
import {
  getAllUsers,
  deleteUser,
  updateUserRole,
  logout,
} from "../api/authApi.js";

import {
  setUsers,
  removeUser,
  logoutUser,
  setError,
  setLoading,
} from "../redux/authSlice.js";

const Admin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { users, user: currentUser } = useSelector(
    (state) => state.auth
  );

  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        dispatch(setLoading(true));
        const res = await getAllUsers();
        dispatch(setUsers(res.data.users));
      } catch (error) {
        dispatch(
          setError(
            error.response?.data?.message || error.message
          )
        );
      } finally {
        dispatch(setLoading(false));
      }
    };

    fetchUsers();
  }, [dispatch]);

  const handleDeleteUser = async (userId) => {
    if (!window.confirm("Are you sure you want to delete this user?")) {
      return;
    }

    try {
      await deleteUser(userId);
      dispatch(removeUser(userId));
    } catch (error) {
      console.log(
        error.response?.data?.message || error.message
      );
    }
  };

  const handleRoleChange = async (userId, role) => {
    try {
      dispatch(setLoading(true));

      const res = await updateUserRole(userId, role);

      dispatch(
        setUsers(
          users.map((user) =>
            user._id === userId
              ? {
                  ...res.data.user,
                  todos: res.data.todos,
                }
              : user
          )
        )
      );
    } catch (error) {
      dispatch(
        setError(
          error.response?.data?.message || error.message
        )
      );
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      dispatch(logoutUser());
      navigate("/login");
    } catch (error) {
      console.log(
        error.response?.data?.message || error.message
      );
    }
  };

  const filteredUsers = useMemo(() => {
    const query = search.toLowerCase();

    return users.filter((user) => {
      if (user._id === currentUser?._id) return false;

      return (
        (user.username || user.name || "")
          .toLowerCase()
          .includes(query) ||
        (user.email || "").toLowerCase().includes(query)
      );
    });
  }, [users, search, currentUser]);

  const greeting =
    new Date().getHours() < 12
      ? "Good morning"
      : new Date().getHours() < 17
      ? "Good afternoon"
      : "Good evening";

  return (
    <div className="min-h-screen bg-white text-slate-900 md:flex">

      {/* Sidebar */}
      <aside className="flex w-full flex-col border-b border-slate-200 bg-white p-5 md:min-h-screen md:w-64 md:border-b-0 md:border-r">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-white">
            <ShieldCheck size={22} />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">
              TaskFlow
            </h2>
            <p className="text-xs text-slate-500">Admin workspace</p>
          </div>
        </div>

        <div className="mt-9">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Workspace
          </p>

          <div className="flex items-center gap-3 rounded-xl bg-slate-100 px-4 py-3 font-semibold text-black">
            <LayoutDashboard size={19} />
            Dashboard
          </div>

          <div className="mt-2 flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-500">
            <Users size={19} />
            User Management
          </div>
        </div>

        <div className="mt-auto hidden border-t border-slate-200 pt-5 md:block">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100">
              <User size={20} />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">
                {currentUser?.name || "Admin"}
              </p>
              <p className="text-xs text-slate-500">Administrator</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-w-0 flex-1 px-4 py-6 sm:px-7 lg:px-10">

        {/* Header */}
        <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-500">
              <ShieldCheck size={16} />
              Administration
            </div>

            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {greeting}, {currentUser?.name?.split(" ")[0] || "Admin"}
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Manage your users and monitor their tasks.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold transition hover:bg-slate-100"
          >
            <LogOut size={17} />
            Logout
          </button>
        </header>

        {/* Admin Profile */}
        <section className="mt-7 flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-sm">
            <User size={21} />
          </div>

          <div className="min-w-0 flex-1">
            <p className="font-semibold">
              {currentUser?.name || "Admin"}
            </p>
            <p className="flex items-center gap-2 truncate text-sm text-slate-500">
              <Mail size={14} />
              {currentUser?.email}
            </p>
          </div>

          <span className="rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-semibold">
            ADMIN
          </span>
        </section>

        {/* Overview Card */}
        <section className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Users
                </p>
                <h2 className="mt-2 text-3xl font-bold">
                  {users.length}
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Registered accounts
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100">
                <Users size={24} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Administrator
            </p>
            <h2 className="mt-2 text-lg font-bold">
              {currentUser?.name || "Admin"}
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Active admin account
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              User Management
            </p>
            <h2 className="mt-2 text-lg font-bold">
              {filteredUsers.length} Users
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Matching your search
            </p>
          </div>
        </section>

        {/* User Management */}
        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold">
                User Management
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                View, manage and monitor registered users.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 sm:w-72">
              <Search size={18} className="text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search users..."
                className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-slate-400"
              />
            </div>
          </div>

          <div className="mt-6 space-y-5">

            {filteredUsers.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 py-12 text-center">
                <Users
                  size={34}
                  className="mx-auto mb-3 text-slate-400"
                />
                <p className="font-semibold">No users found</p>
                <p className="mt-1 text-sm text-slate-500">
                  Try another name or email.
                </p>
              </div>
            ) : (
              filteredUsers.map((user) => (
                <div
                  key={user._id}
                  className="rounded-xl border border-slate-200 p-4 sm:p-5"
                >

                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-100">
                        <User size={20} />
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate font-bold">
                          {user.name || "Unknown User"}
                        </h3>

                        <p className="mt-1 flex items-center gap-2 truncate text-sm text-slate-500">
                          <Mail size={14} />
                          {user.email}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        value={user.role || "user"}
                        onChange={(event) =>
                          handleRoleChange(user._id, event.target.value)
                        }
                        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-black"
                        aria-label={`Role for ${user.name}`}
                      >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                      </select>

                      <button
                        onClick={() => handleDeleteUser(user._id)}
                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                        aria-label={`Delete ${user.name}`}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>

                  <div className="mt-5 rounded-xl bg-slate-50 p-3 sm:p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Settings size={16} />
                        <h4 className="text-sm font-semibold">
                          User Tasks
                        </h4>
                      </div>

                      <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-600">
                        {user.todos?.length || 0} Tasks
                      </span>
                    </div>

                    <AdminTaskTable tasks={user.todos || []} />
                  </div>

                </div>
              ))
            )}

          </div>
        </section>

        <p className="mt-6 text-center text-xs text-slate-400">
          TaskFlow Admin Workspace
        </p>
      </main>
    </div>
  );
};

export default Admin;
