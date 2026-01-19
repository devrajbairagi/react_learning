import { useEffect, useState } from "react";
import UserCard from "./components/UserCard";
import "./index.css"
function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br 
                    from-indigo-100 via-purple-100 to-pink-100">

      {/* Header */}
      <header className="text-center py-12">
        <h1 className="text-4xl font-extrabold text-gray-800">
          Users Directory
        </h1>
        <p className="text-gray-600 mt-2">
          Beautiful UI with Third-Party API using React
        </p>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-6 pb-12">
        {loading ? (
          <p className="text-center text-lg text-gray-700">
            Loading users...
          </p>
        ) : (
          <div className="grid gap-8 
                          grid-cols-1 
                          sm:grid-cols-2 
                          md:grid-cols-3 
                          lg:grid-cols-4">
            {users.map(user => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
