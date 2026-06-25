import { useState, useEffect } from "react";

export default function Nilai() {
  const mahasiswa = JSON.parse(
    localStorage.getItem("mahasiswa") || "[]"
  );

  const matkul = JSON.parse(
    localStorage.getItem("matkul") || "[]"
  );

  const [nilaiData, setNilaiData] = useState(() => {
    const data = localStorage.getItem("nilai");
    return data ? JSON.parse(data) : [];
  });

  const [namaMahasiswa, setNamaMahasiswa] = useState("");
  const [mataKuliah, setMataKuliah] = useState("");
  const [nilai, setNilai] = useState("");

  useEffect(() => {
    localStorage.setItem(
      "nilai",
      JSON.stringify(nilaiData)
    );
  }, [nilaiData]);

  const tambahNilai = () => {
    if (!namaMahasiswa || !mataKuliah || !nilai) {
      alert("Lengkapi data");
      return;
    }

    setNilaiData([
      ...nilaiData,
      {
        id: Date.now(),
        namaMahasiswa,
        mataKuliah,
        nilai,
      },
    ]);

    setNamaMahasiswa("");
    setMataKuliah("");
    setNilai("");
  };

  const hapusNilai = (id) => {
    setNilaiData(
      nilaiData.filter((n) => n.id !== id)
    );
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">
        Data Nilai
      </h1>

      <div className="bg-white p-4 rounded shadow mb-6">

        <select
          value={namaMahasiswa}
          onChange={(e) =>
            setNamaMahasiswa(e.target.value)
          }
          className="border p-2 rounded w-full mb-2"
        >
          <option value="">
            Pilih Mahasiswa
          </option>

          {mahasiswa.map((m) => (
            <option key={m.id} value={m.nama}>
              {m.nama}
            </option>
          ))}
        </select>

        <select
          value={mataKuliah}
          onChange={(e) =>
            setMataKuliah(e.target.value)
          }
          className="border p-2 rounded w-full mb-2"
        >
          <option value="">
            Pilih Mata Kuliah
          </option>

          {matkul.map((m) => (
            <option key={m.id} value={m.nama}>
              {m.nama}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Nilai"
          value={nilai}
          onChange={(e) =>
            setNilai(e.target.value)
          }
          className="border p-2 rounded w-full mb-2"
        />

        <button
          onClick={tambahNilai}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Simpan Nilai
        </button>
      </div>

      <table className="w-full bg-white">
        <thead>
          <tr>
            <th>Mahasiswa</th>
            <th>Mata Kuliah</th>
            <th>Nilai</th>
            <th>Aksi</th>
          </tr>
        </thead>

        <tbody>
          {nilaiData.map((n) => (
            <tr key={n.id}>
              <td>{n.namaMahasiswa}</td>
              <td>{n.mataKuliah}</td>
              <td>{n.nilai}</td>
              <td>
                <button
                  onClick={() =>
                    hapusNilai(n.id)
                  }
                  className="bg-red-500 text-white px-2 py-1 rounded"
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