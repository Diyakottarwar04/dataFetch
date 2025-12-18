import useFetch from "../hooks/useFetch";

export default function Users() {
  const { data, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  if (loading) return <p className="loading">Loading users...</p>;
  if (error) return <p className="error">Error: {error}</p>;

  return (
    <ul className="users-list">
      {data.map((user) => (
        <li key={user.id} className="user-item">
          <span className="avatar">{user.name[0]}</span>
          <span>{user.name}</span>
        </li>
      ))}
    </ul>
  );
}
