import { useState, useEffect } from "react";
import api from "../services/api";

export default function Matakuliah() {
  const [matakuliah, setMatakuliah] = useState([]);

  const [kodeMk, setKodeMk] = useState("");
  const [namaMk, setNamaMk] = useState("");
  const [sks, setSks] = useState("");
  const [editId, setEditId] = useState(null);

  const getMatakuliah = async () => {
    try {
      const response = await api.get("/matakuliah");
      setMatakuliah(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getMatakuliah();
  }, []);

  const tambahMatakuliah = async () => {
  try {
    if (editId) {
      await api.put(`/matakuliah/${editId}`, {
        kode: kodeMk,
        nama: namaMk,
        sks,
      });

      setEditId(null);
    } else {
      await api.post("/matakuliah", {
        kode: kodeMk,
        nama: namaMk,
        sks,
      });
    }

    await getMatakuliah();

    setKodeMk("");
    setNamaMk("");
    setSks("");
  } catch (error) {
    console.error(error);
    alert("Gagal simpan");
  }
};

const editMatakuliah = (mk) => {
  setEditId(mk.id);

  setKodeMk(mk.kode);
  setNamaMk(mk.nama);
  setSks(mk.sks);
};

const hapusMatakuliah = async (id) => {
  try {
    await api.delete(`/matakuliah/${id}`);

    await getMatakuliah();
  } catch (error) {
    console.error(error);
    alert("Gagal hapus");
  }
};

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">
        Data Mata Kuliah
      </h1>

      <div className="bg-white p-4 rounded shadow mb-6">
        <div className="grid gap-3">
          <input
            type="text"
            placeholder="Kode MK"
            value={kodeMk}
            onChange={(e) =>
              setKodeMk(e.target.value)
            }
            className="border p-2 rounded"
          />

          <input
            type="text"
            placeholder="Nama Mata Kuliah"
            value={namaMk}
            onChange={(e) =>
              setNamaMk(e.target.value)
            }
            className="border p-2 rounded"
          />

          <input
            type="number"
            placeholder="SKS"
            value={sks}
            onChange={(e) =>
              setSks(e.target.value)
            }
            className="border p-2 rounded"
          />

          <button
            onClick={tambahMatakuliah}
            className="bg-green-600 text-white p-2 rounded"
          >
            {editId
              ? "Update Mata Kuliah"
              : "Tambah Mata Kuliah"}
          </button>
        </div>
      </div>

      <table className="w-full bg-white shadow rounded">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-3">Kode</th>
            <th className="p-3">Nama MK</th>
            <th className="p-3">SKS</th>
            <th className="p-3">Aksi</th>
          </tr>
        </thead>

        <tbody>
  {matakuliah.map((mk) => (
    <tr key={mk.id}>
      <td className="p-3">
        {mk.kode}
      </td>

      <td className="p-3">
        {mk.nama}
      </td>

      <td className="p-3">
        {mk.sks}
      </td>

      <td className="p-3 flex gap-2">
  <button
    onClick={() => editMatakuliah(mk)}
    className="bg-yellow-500 text-white px-3 py-1 rounded"
  >
    Edit
  </button>

  <button
    onClick={() => hapusMatakuliah(mk.id)}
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