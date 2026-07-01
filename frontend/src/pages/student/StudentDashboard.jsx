import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MemoDisplay from "../../components/MemoDisplay";
import Loader from "../../components/Loader";
import { useStudentAuth } from "../../context/StudentAuthContext";
import { fetchMyResults } from "../../api/studentApi";

export default function StudentDashboard() {
  const { hallticket, name, logout } = useStudentAuth();

  const [examType, setExamType] = useState("regular");
  const [memo, setMemo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetchMyResults(examType)
      .then(setMemo)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [examType]);

  const handlePrint = () => window.print();

  return (
    <div className="min-h-screen bg-portal-bg">
      <header className="bg-portal-navy text-white px-6 py-4 flex items-center justify-between print:hidden flex-wrap gap-3">
        <div>
          <p className="font-bold text-lg">My Results</p>
          <p className="text-xs text-white/60">
            {name || hallticket} • Hall Ticket {hallticket}
          </p>
        </div>
        <div className="flex gap-3">
          <button onClick={handlePrint} className="text-sm border border-white/30 px-4 py-1.5 rounded hover:bg-white/10 transition-colors">
            🖨️ Print
          </button>
          <Link to="/" className="text-sm border border-white/30 px-4 py-1.5 rounded hover:bg-white/10 transition-colors">
            Home
          </Link>
          <button onClick={logout} className="text-sm border border-white/30 px-4 py-1.5 rounded hover:bg-white/10 transition-colors">
            Log Out
          </button>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 pt-6 print:hidden">
        <div className="flex gap-6">
          {["regular", "supplementary"].map((type) => (
            <label key={type} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="examType"
                value={type}
                checked={examType === type}
                onChange={() => setExamType(type)}
                className="accent-portal-blue w-4 h-4"
              />
              <span className="capitalize text-sm text-portal-navy font-medium">{type}</span>
            </label>
          ))}
        </div>
      </div>

      {loading ? (
        <Loader />
      ) : error ? (
        <div className="max-w-5xl mx-auto px-4 py-8">
          <div className="bg-red-50 border border-red-200 text-portal-fail rounded-lg p-4 text-sm">
            {error}
          </div>
        </div>
      ) : (
        <MemoDisplay memo={memo} />
      )}
    </div>
  );
}
