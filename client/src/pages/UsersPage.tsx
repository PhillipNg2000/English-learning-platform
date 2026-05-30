import { useEffect, useState } from "react";

type User = {
  id: number;
  name: string;
  email: string;
};

const UsersPage = () => {
  // users state
  const [users, setUsers] = useState<User[]>([]);

  // loading state
  const [loading, setLoading] =
    useState(true);

  // error state
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          "http://localhost:5000/api/users"
        );

        const data = await response.json();

        setUsers(data);
      } catch (err) {
        setError("Failed to fetch users");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // loading UI
  if (loading) {
    return (
      <h1 className="text-3xl p-10">
        Loading...
      </h1>
    );
  }

  // error UI
  if (error) {
    return (
      <h1 className="text-3xl text-red-500 p-10">
        {error}
      </h1>
    );
  }

  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold mb-8">
        Users
      </h1>

      <div className="space-y-4">
        {users.map((user) => (
          <div
            key={user.id}
            className="bg-white shadow-md rounded-lg p-5"
          >
            <h2 className="text-xl font-semibold">
              {user.name}
            </h2>

            <p className="text-gray-600">
              {user.email}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UsersPage;