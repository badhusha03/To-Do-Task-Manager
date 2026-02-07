import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { useState, useEffect } from "react";
import Auth from "./Auth";
import "./App.css";

export default function App() {
  const [user, setUser] = useState(null);
  const [task, setTask] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("medium");
  const [category, setCategory] = useState("College");
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState("dashboard");
  const [calendarDate, setCalendarDate] = useState(new Date());
  const [profilePic, setProfilePic] = useState(null);
  const [newUsername, setNewUsername] = useState("");
  const [joinedDate] = useState(
    new Date().toLocaleDateString()
  );

  // Load user and tasks from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem("loggedInUser");
    if (savedUser) setUser(savedUser);

    const savedTasks =
      JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(savedTasks);
  }, []);

  // Save tasks to localStorage
  useEffect(() => {
    localStorage.setItem(
      "tasks",
      JSON.stringify(tasks)
    );
  }, [tasks]);

  // 🔔 Reminder System
useEffect(() => {
  const today = new Date().toDateString();

  const dueToday = tasks.filter(
    (t) =>
      t.dueDate &&
      new Date(t.dueDate).toDateString() ===
        today &&
      !t.completed
  );

  if (dueToday.length > 0) {
    alert(
      `🔔 You have ${dueToday.length} task(s) due today!`
    );
  }
}, [tasks]);


  // Add new task
  const addTask = () => {
    if (!task.trim()) return;

    setTasks([
      ...tasks,
      {
        text: task,
        completed: false,
        dueDate,
        priority,
        category, // ✅ Save category
      },
    ]);

    setTask("");
    setDueDate("");
    setPriority("medium");
    setCategory("College");
  };

  // Filter tasks
  const filteredTasks = tasks.filter((t) => {
    const matchFilter =
      filter === "all" ||
      (filter === "completed" && t.completed) ||
      (filter === "pending" && !t.completed);

    const matchSearch = t.text
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      categoryFilter === "all" ||
      t.category === categoryFilter;

    return (
      matchFilter &&
      matchSearch &&
      matchCategory
    );
  });

  // Stats for dashboard
  const stats = {
    total: tasks.length,
    completed: tasks.filter((t) => t.completed).length,
    pending: tasks.filter((t) => !t.completed).length,
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("loggedInUser");
    setUser(null);
  };

  if (!user) {
    return <Auth onLogin={setUser} />;
  }

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <div className="sidebar">
        <h2>Task Manager</h2>

        <p onClick={() => setPage("dashboard")}>
          📊 Dashboard
        </p>

        <p onClick={() => setPage("tasks")}>
          📝 My Tasks
        </p>

        <p onClick={() => setPage("settings")}>
          ⚙ Settings
        </p>

        <p onClick={() => setPage("profile")}>
          👤 Profile
        </p>
        <p onClick={() => setPage("calendar")}>
  📅 Calendar
</p>

      </div>

      {/* Main Content */}
      <div className="main-content">
        <div className="header">
          <h3>Welcome, {user}</h3>
          <button
            className="logout-btn"
            onClick={logout}
          >
            Logout
          </button>
        </div>

        {/* DASHBOARD PAGE */}
        {page === "dashboard" && (
          <div className="stats">
            <div className="stat-card">
              <h2>{stats.total}</h2>
              <p>Total Tasks</p>
            </div>
            <div className="stat-card">
              <h2>{stats.completed}</h2>
              <p>Completed</p>
            </div>
            <div className="stat-card">
              <h2>{stats.pending}</h2>
              <p>Pending</p>
            </div>
          </div>
        )}

        {/* TASKS PAGE */}
        {page === "tasks" && (
          <>
            <div className="panel">
              <h3>Add New Task</h3>
              <div className="controls">
                <input
                  placeholder="Task name..."
                  value={task}
                  onChange={(e) =>
                    setTask(e.target.value)
                  }
                />

                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) =>
                    setDueDate(e.target.value)
                  }
                />

                <select
                  value={priority}
                  onChange={(e) =>
                    setPriority(e.target.value)
                  }
                >
                  <option value="high">
                    High Priority
                  </option>
                  <option value="medium">
                    Medium Priority
                  </option>
                  <option value="low">
                    Low Priority
                  </option>
                </select>

                {/* Category Dropdown */}
                <select
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value)
                  }
                >
                  <option value="College">
                    College
                  </option>
                  <option value="Personal">
                    Personal
                  </option>
                  <option value="Project">
                    Project
                  </option>
                </select>

                <button onClick={addTask}>
                  Add Task
                </button>

                <input
                  placeholder="Search tasks..."
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                />

                <select
                  value={filter}
                  onChange={(e) =>
                    setFilter(e.target.value)
                  }
                >
                  <option value="all">
                    All Status
                  </option>
                  <option value="completed">
                    Completed
                  </option>
                  <option value="pending">
                    Pending
                  </option>
                </select>

                {/* Category Filter */}
                <select
                  value={categoryFilter}
                  onChange={(e) =>
                    setCategoryFilter(
                      e.target.value
                    )
                  }
                >
                  <option value="all">
                    All Categories
                  </option>
                  <option value="College">
                    College
                  </option>
                  <option value="Personal">
                    Personal
                  </option>
                  <option value="Project">
                    Project
                  </option>
                </select>
              </div>
            </div>

            <div className="task-grid">
              {filteredTasks.map((t, i) => (
                <div
  key={i}
  className={`task-card ${t.priority} ${
    t.dueDate &&
    new Date(t.dueDate).toDateString() ===
      new Date().toDateString()
      ? "due-today"
      : ""
  }`}
>

                  <div>
                    <div className="task-title">
                      {t.text}
                    </div>
                    <div className="task-meta">
                      Due: {t.dueDate || "No date"}
                    </div>
                    <div className="task-meta">
                      Priority: {t.priority}
                    </div>
                    <div className="task-meta">
                      Category: {t.category}
                    </div>
                  </div>

                  <div className="task-actions">
                    <button
                      className="complete-btn"
                      onClick={() => {
                        const newTasks = [
                          ...tasks,
                        ];
                        newTasks[i].completed =
                          !newTasks[i].completed;
                        setTasks(newTasks);
                      }}
                    >
                      {t.completed
                        ? "Undo"
                        : "Complete"}
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() =>
                        setTasks(
                          tasks.filter(
                            (_, index) =>
                              index !== i
                          )
                        )
                      }
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* SETTINGS PAGE */}
        {page === "settings" && (
          <div className="panel">
            <h3>Settings</h3>

            <button
              onClick={() =>
                document.body.classList.toggle(
                  "dark"
                )
              }
              style={{
                padding: "10px",
                marginBottom: "10px",
              }}
            >
              Toggle Dark Mode
            </button>

            <hr />

            <h4>Change Username</h4>
            <input
              placeholder="New username..."
              value={newUsername}
              onChange={(e) =>
                setNewUsername(e.target.value)
              }
              style={{
                padding: "8px",
                marginBottom: "10px",
              }}
            />

            <br />

            <button
              onClick={() => {
                if (!newUsername) return;
                localStorage.setItem(
                  "loggedInUser",
                  newUsername
                );
                setUser(newUsername);
                setNewUsername("");
                alert("Username updated!");
              }}
              style={{
                padding: "8px",
                background: "#1e90ff",
                color: "white",
                border: "none",
              }}
            >
              Save Username
            </button>

            <hr />

            <button
              onClick={() => setTasks([])}
              style={{
                padding: "10px",
                background: "red",
                color: "white",
                marginTop: "10px",
              }}
            >
              Clear All Tasks
            </button>

            <hr />

            <button
              onClick={() => {
                localStorage.clear();
                setUser(null);
              }}
              style={{
                padding: "10px",
                background: "#333",
                color: "white",
                marginTop: "10px",
              }}
            >
              Reset Account & Logout
            </button>
          </div>
        )}

        {/* PROFILE PAGE */}
        {page === "profile" && (
          <div
            className="panel"
            style={{ textAlign: "center" }}
          >
            <h3>User Profile</h3>

            <div
              style={{ marginBottom: "15px" }}
            >
              {profilePic ? (
                <img
                  src={profilePic}
                  alt="Profile"
                  style={{
                    width: "120px",
                    height: "120px",
                    borderRadius: "50%",
                    objectFit: "cover",
                  }}
                />
              ) : (
                <div
                  style={{
                    width: "120px",
                    height: "120px",
                    borderRadius: "50%",
                    background: "#ddd",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "auto",
                  }}
                >
                  No Photo
                </div>
              )}

              <br />

              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file =
                    e.target.files[0];
                  if (!file) return;
                  const reader =
                    new FileReader();
                  reader.onload = () =>
                    setProfilePic(
                      reader.result
                    );
                  reader.readAsDataURL(file);
                }}
              />
            </div>

            <p>
              <b>Username:</b> {user}
            </p>
            <p>
              <b>Member Since:</b>{" "}
              {joinedDate}
            </p>
            <p>
              <b>Total Tasks:</b>{" "}
              {stats.total}
            </p>
            <p>
              <b>Completed Tasks:</b>{" "}
              {stats.completed}
            </p>
            <p>
              <b>Productivity:</b>{" "}
              {stats.total === 0
                ? "0%"
                : `${Math.round(
                    (stats.completed /
                      stats.total) *
                      100
                  )}%`}
            </p>
          </div>
        )}
                {/* CALENDAR PAGE */}
        {page === "calendar" && (
          <div className="panel">
            <h3>Task Calendar</h3>

            <Calendar
              onChange={setCalendarDate}
              value={calendarDate}
            />

            <h4 style={{ marginTop: "15px" }}>
              Tasks on {calendarDate.toDateString()}
            </h4>

            {tasks.filter((t) => {
              if (!t.dueDate) return false;
              return (
                new Date(t.dueDate).toDateString() ===
                calendarDate.toDateString()
              );
            }).length === 0 && (
              <p>No tasks for this date</p>
            )}

            {tasks
              .filter((t) => {
                if (!t.dueDate) return false;
                return (
                  new Date(t.dueDate).toDateString() ===
                  calendarDate.toDateString()
                );
              })
              .map((t, i) => (
                <div
                  key={i}
                  className="task-card"
                  style={{ marginBottom: "10px" }}
                >
                  <div className="task-title">
                    {t.text}
                  </div>
                  <div className="task-meta">
                    Priority: {t.priority}
                  </div>
                  <div className="task-meta">
                    Category: {t.category}
                  </div>
                </div>
              ))}
          </div>
        )}

      </div>
    </div>
  );
}
