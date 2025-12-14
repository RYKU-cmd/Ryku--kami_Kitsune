import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import TaskPanel from "./components/TaskPanel";

function App() {
  return (
    <div className="dashboard">
      <Topbar />

      <div style={{ display: "grid", gridTemplateColumns: "260px 1fr" }}>
        <Sidebar />
        <TaskPanel />
      </div>
    </div>
  );
}

export default App;
