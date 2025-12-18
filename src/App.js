import Users from "./components/Users";
import "./index.css";

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>Reusable Data Fetching Hook</h1>
        <p>useFetch(url, dependencies)</p>
      </header>

      <div className="card">
        <h2 className="section-title">Users List</h2>
        <Users />
      </div>
    </div>
  );
}