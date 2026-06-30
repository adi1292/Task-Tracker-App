import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
const [editingTask, setEditingTask] = useState(null);
const [editTitle, setEditTitle] = useState("");
const [editDescription, setEditDescription] = useState("");
  const navigate = useNavigate();
  const [priority, setPriority] = useState("Medium");
const [editPriority, setEditPriority] = useState("Medium");
const [dueDate, setDueDate] = useState("");
const [editDueDate, setEditDueDate] = useState("");
  // Fetch Tasks
  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem("token");

      const { data } = await API.get("/tasks", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTasks(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Create Task
  const createTask = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

  await API.post(
  "/tasks",
  {
    title,
    description,
    status: "Pending",
    priority,
    dueDate,
  },  {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
setTitle("");
setDescription("");
setPriority("Medium");
setDueDate("");

      fetchTasks();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to create task");
    }
  };
  

  // Delete Task
  const deleteTask = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await API.delete(`/tasks/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };
// Update Status
const updateTaskStatus = async (id, currentStatus) => {
  try {
    const token = localStorage.getItem("token");

    const newStatus =
      currentStatus === "Pending"
        ? "Completed"
        : "Pending";

    await API.put(
      `/tasks/${id}`,
      {
        status: newStatus,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    fetchTasks();
  } catch (error) {
    console.log(error);
  }
};

// Update Task
const updateTask = async (e) => {
  e.preventDefault();

  try {
    const token = localStorage.getItem("token");

    await API.put(
  `/tasks/${editingTask._id}`,
  {
    title: editTitle,
    description: editDescription,
    status: editingTask.status,
    priority: editPriority,
     dueDate: editDueDate,
  },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

   setEditingTask(null);
setEditTitle("");
setEditDescription("");
setEditPriority("Medium");
setEditDueDate("");

    fetchTasks();
  } catch (error) {
    console.log(error);
    alert("Failed to update task");
  }
};

// Logout
const logout = () => {
  localStorage.removeItem("token");
  navigate("/");
};

  // Statistics
  const totalTasks = tasks.length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  // Search
 const filteredTasks = tasks.filter((task) => {
  const matchesSearch = task.title
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesFilter =
    filter === "All" || task.status === filter;

  return matchesSearch && matchesFilter;
});

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}

      <nav className="bg-blue-600 shadow-lg">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

          <h1 className="text-3xl font-bold text-white">
            Task Tracker
          </h1>

          <button
            onClick={logout}
            className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg transition"
          >
            Logout
          </button>

        </div>
      </nav>
      <div className="max-w-6xl mx-auto px-6 py-8">
        <h2 className="text-5xl font-bold text-center mb-10">
          Welcome Back 👋
        </h2>

        {/* Statistics */}

        <div className="grid md:grid-cols-3 gap-6 mb-10">

          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <h3 className="text-gray-500 font-semibold">
              Total Tasks
            </h3>

            <p className="text-4xl font-bold text-blue-600 mt-2">
              {totalTasks}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <h3 className="text-gray-500 font-semibold">
              Pending
            </h3>

            <p className="text-4xl font-bold text-yellow-500 mt-2">
              {pendingTasks}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <h3 className="text-gray-500 font-semibold">
              Completed
            </h3>

            <p className="text-4xl font-bold text-green-500 mt-2">
              {completedTasks}
            </p>
          </div>

        </div>

        {/* Create Task */}

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-10">

          <h2 className="text-3xl font-bold mb-6">
            Create New Task
          </h2>

          <form
            onSubmit={createTask}
            className="space-y-5"
          >

            <input
              type="text"
              placeholder="Task Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <textarea
              rows="4"
              placeholder="Task Description"
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
              className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
<select
  value={priority}
  onChange={(e) => setPriority(e.target.value)}
  className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
>
  <option value="High">🔴 High</option>
  <option value="Medium">🟡 Medium</option>
  <option value="Low">🟢 Low</option>
</select>
<input
  type="date"
  value={dueDate}
  onChange={(e) => setDueDate(e.target.value)}
  className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
/>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition"
            >
              Create Task
            </button>

          </form>

        </div>
{/* Edit Task */}

{editingTask && (
  <div className="bg-white rounded-2xl shadow-lg p-8 mb-10">
    <h2 className="text-3xl font-bold text-blue-600 mb-6">
      Edit Task
    </h2>

    <form onSubmit={updateTask} className="space-y-5">

      <input
        type="text"
        value={editTitle}
        onChange={(e) => setEditTitle(e.target.value)}
        className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <textarea
        rows="4"
        value={editDescription}
        onChange={(e) => setEditDescription(e.target.value)}
        className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
<select
  value={editPriority}
  onChange={(e) => setEditPriority(e.target.value)}
  className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
>
  <option value="High">🔴 High</option>
  <option value="Medium">🟡 Medium</option>
  <option value="Low">🟢 Low</option>
</select>
<input
  type="date"
  value={editDueDate}
  onChange={(e) => setEditDueDate(e.target.value)}
  className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
/>
      <div className="flex gap-4">

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"
        >
          Save Changes
        </button>

        <button
          type="button"
          onClick={() => {
            setEditingTask(null);
setEditTitle("");
setEditDescription("");
setEditPriority("Medium");
setEditDueDate("");
          }}
          className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-xl"
        >
          Cancel
        </button>

      </div>

    </form>
  </div>
)}
        {/* Search */}
<div className="flex gap-4 mt-6 mb-8">

  <button
    onClick={() => setFilter("All")}
    className={`px-5 py-2 rounded-lg font-semibold ${
      filter === "All"
        ? "bg-blue-600 text-white"
        : "bg-white border"
    }`}
  >
    All
  </button>

  <button
    onClick={() => setFilter("Pending")}
    className={`px-5 py-2 rounded-lg font-semibold ${
      filter === "Pending"
        ? "bg-yellow-500 text-white"
        : "bg-white border"
    }`}
  >
    Pending
  </button>

  <button
    onClick={() => setFilter("Completed")}
    className={`px-5 py-2 rounded-lg font-semibold ${
      filter === "Completed"
        ? "bg-green-600 text-white"
        : "bg-white border"
    }`}
  >
    Completed
  </button>

</div>
        <div className="flex flex-col md:flex-row justify-between items-center mb-6">

          <h2 className="text-4xl font-bold">
            My Tasks
          </h2>

          <input
            type="text"
            placeholder="🔍 Search tasks..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="mt-4 md:mt-0 border rounded-xl px-4 py-3 w-full md:w-80 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>

        {filteredTasks.length === 0 ? (

          <div className="bg-white rounded-2xl shadow-lg p-10 text-center text-xl">
            No Tasks Found
          </div>

        ) : (

          <div className="grid md:grid-cols-2 gap-6">

            {filteredTasks.map((task) => (

     <div
  key={task._id}
  className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition"
>
  <h3 className="text-2xl font-bold">
    📌 {task.title}
  </h3>

<p className="text-gray-600 mt-3">
  {task.description}
</p>
<p className="mt-3 font-semibold">
  Priority:{" "}
  {task.priority === "High" && (
    <span className="text-red-600">🔴 High</span>
  )}

  {task.priority === "Medium" && (
    <span className="text-yellow-600">🟡 Medium</span>
  )}

  {task.priority === "Low" && (
    <span className="text-green-600">🟢 Low</span>
  )}

  {!task.priority && (
    <span className="text-yellow-600">🟡 Medium</span>
  )}
</p>

<p className="mt-2 text-gray-700">
  📅 Due:{" "}
  {task.dueDate
    ? new Date(task.dueDate).toLocaleDateString()
    : "No due date"}
</p>

<div className="mt-5">

  <span
    className={`px-4 py-2 rounded-full text-sm font-semibold ${
      task.status === "Pending"
        ? "bg-yellow-100 text-yellow-700"
        : "bg-green-100 text-green-700"
    }`}
  >
    {task.status}
  </span>

</div>
               <div className="flex gap-3 mt-6">

  <button
   onClick={() => {
  setEditingTask(task);
  setEditTitle(task.title);
  setEditDescription(task.description);
  setEditPriority(task.priority || "Medium");
  setEditDueDate(
    task.dueDate ? task.dueDate.substring(0, 10) : ""
  );
}}
 className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
  >
    ✏ Edit
  </button>

  <button
    onClick={() =>
      updateTaskStatus(
        task._id,
        task.status
      )
    }
    className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
  >
    {task.status === "Pending"
      ? "✓ Complete"
      : "↩ Pending"}
  </button>

  <button
    onClick={() =>
      deleteTask(task._id)
    }
    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
  >
    🗑 Delete
  </button>

</div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default Dashboard;