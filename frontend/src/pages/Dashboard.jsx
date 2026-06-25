import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const totalMahasiswa = JSON.parse(
    localStorage.getItem("mahasiswa") || "[]"
  ).length;

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-blue-600 text-white p-4">
        <h1 className="text-2xl font-bold">
          Dashboard SIAKAD
        </h1>
      </div>

      <div className="p-6 grid grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded shadow">
          <h2 className="font-bold">Mahasiswa</h2>
          <p className="text-3xl">{totalMahasiswa}</p>
        </div>

        <div className="bg-white p-5 rounded shadow">
          <h2 className="font-bold">Mata Kuliah</h2>
          <p className="text-3xl">15</p>
        </div>

        <div className="bg-white p-5 rounded shadow">
          <h2 className="font-bold">Nilai</h2>
          <p className="text-3xl">450</p>
        </div>
      </div>

      <div className="px-6">
        <button
          onClick={() => navigate("/mahasiswa")}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Kelola Mahasiswa
        </button>

        <button
          onClick={() => navigate("/matakuliah")}
          className="bg-green-600 text-white px-4 py-2 rounded ml-2"
        >
          Kelola Mata Kuliah
        </button>

        <button
          onClick={() => navigate("/nilai")}
          className="bg-purple-600 text-white px-4 py-2 rounded ml-2"
        >
          Kelola Nilai
        </button>
      </div>
    </div>
  );
}