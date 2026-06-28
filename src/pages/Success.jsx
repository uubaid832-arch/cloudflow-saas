import { Link } from "react-router-dom";

function Success() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
      <div className="text-center">
        <h1 className="text-5xl mb-4">🎉</h1>

        <h2 className="text-4xl font-bold mb-4">Welcome to CloudFlow</h2>

        <p className="text-gray-400 mb-8">Your workspace is ready.</p>

        <Link to="/dashboard" className="bg-cyan-500 px-8 py-4 rounded-lg">
          Go To Dashboard
        </Link>
      </div>
    </div>
  );
}

export default Success;
