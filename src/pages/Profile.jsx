export default function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded shadow w-96">

        <h2 className="text-2xl font-bold mb-6 text-center">
          Profile 👤
        </h2>

        <p className="mb-3">
          <strong>Name:</strong> {user?.name || "Not set"}
        </p>

        <p className="mb-3">
          <strong>Email:</strong> {user?.email || "Not set"}
        </p>

      </div>
    </div>
  );
}
