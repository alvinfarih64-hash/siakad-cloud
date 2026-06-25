import { useState, useEffect } from "react";
import api from "../services/api";

export default function Mahasiswa() {
  const [mahasiswa, setMahasiswa] = useState([]);

  const [nim, setNim] = useState("");
  const [nama, setNama] = useState("");
  const [jurusan, setJurusan] = useState("");
  const [editId, setEditId] = useState(null);

  const getMahasiswa = async () => {
    try {
      const response = await api.get("/mahasiswa");
      setMahasiswa(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getMahasiswa();
  }, []);

  const tambahMahasiswa = async () => {
  if (!nim || !nama || !jurusan) {
    alert("Semua field wajib diisi");
    return;
  }

  try {
    if (editId) {
      await api.put(`/mahasiswa/${editId}`, {
        nim,
        nama,
        jurusan,
      });

      setEditId(null);
    } else {
      await api.post("/mahasiswa", {
        nim,
        nama,
        jurusan,
      });
    }

    await getMahasiswa();

    setNim("");
    setNama("");
    setJurusan("");
  } catch (error) {
    console.error(error);
    alert("Gagal simpan data");
  }
};

  const hapusMahasiswa = async (id) => {
    try {
      await api.delete(`/mahasiswa/${id}`);

      await getMahasiswa();
    } catch (error) {
      console.error(error);
      alert("Gagal hapus data");
    }
  };

  const editMahasiswa = (mhs) => {
  setEditId(mhs.id);
  setNim(mhs.nim);
  setNama(mhs.nama);
  setJurusan(mhs.jurusan);
};

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">
        Data Mahasiswa
      </h1>

      <div className="bg-white p-4 rounded shadow mb-6">
        <div className="grid gap-3">
          <input
            type="text"
            placeholder="NIM"
            value={nim}
            onChange={(e) => setNim(e.target.value)}
            className="border p-2 rounded"
          />

          <input
            type="text"
            placeholder="Nama"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            className="border p-2 rounded"
          />

          <input
            type="text"
            placeholder="Jurusan"
            value={jurusan}
            onChange={(e) => setJurusan(e.target.value)}
            className="border p-2 rounded"
          />

          <button
            onClick={tambahMahasiswa}
            className="bg-green-600 text-white p-2 rounded"
          >
            {editId ? "Update Mahasiswa" : "Tambah Mahasiswa"}
          </button>
        </div>
      </div>

      <table className="w-full bg-white shadow rounded">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-3">NIM</th>
            <th className="p-3">Nama</th>
            <th className="p-3">Jurusan</th>
            <th className="p-3">Aksi</th>
          </tr>
        </thead>

        <tbody>
          {mahasiswa.map((mhs) => (
            <tr key={mhs.id}>
              <td className="p-3">{mhs.nim}</td>
              <td className="p-3">{mhs.nama}</td>
              <td className="p-3">{mhs.jurusan}</td>

            <td className="p-3 flex gap-2">
  <button
    onClick={() => editMahasiswa(mhs)}
    className="bg-yellow-500 text-white px-3 py-1 rounded"
  >
    Edit
  </button>

  <button
    onClick={() => hapusMahasiswa(mhs.id)}
    className="bg-red-500 text-white px-3 py-1 rounded"
  >
    Hapus
  </button>
</td>  
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}