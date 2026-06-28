import { useContext } from "react";
import { UserContext } from "../../context/UserContext";

function UserProfile() {
  const { userData } = useContext(UserContext);

  return (
    <div className="bg-slate-900 p-6 rounded-2xl">
      <h2 className="text-2xl font-bold mb-6">User Profile</h2>

      <div className="space-y-4">
        <p>
          <strong>Name:</strong> {userData.fullName || "Demo User"}
        </p>

        <p>
          <strong>Email:</strong> {userData.email || "demo@gmail.com"}
        </p>

        <p>
          <strong>Plan:</strong> {userData.plan || "Professional"}
        </p>

        <p>
          <strong>Workspace:</strong> {userData.workspace || "CloudFlow"}
        </p>
      </div>
    </div>
  );
}

export default UserProfile;
