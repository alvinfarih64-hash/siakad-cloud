const express = require("express");
const cors = require("cors");
const pool = require("./db");

console.log(process.env.DATABASE_URL);

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT NOW()"
    );

    res.json({
      message: "Koneksi Neon Berhasil",
      time: result.rows[0],
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: "Gagal konek database",
    });
  }
});

app.post("/mahasiswa", async (req, res) => {
  try {
    const { nim, nama, jurusan } = req.body;

    const result = await pool.query(
      `INSERT INTO mahasiswa (nim, nama, jurusan)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [nim, nama, jurusan]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: "Gagal simpan mahasiswa",
    });
  }
});

app.get("/mahasiswa", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM mahasiswa ORDER BY id DESC"
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: "Gagal ambil data",
    });
  }
});

app.delete("/mahasiswa/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      "DELETE FROM mahasiswa WHERE id = $1",
      [id]
    );

    res.json({
      message: "Data berhasil dihapus",
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: "Gagal hapus data",
    });
  }
});

(async () => {
  try {
    const result = await pool.query("SELECT NOW()");
    console.log("DATABASE CONNECTED");
    console.log(result.rows[0]);
  } catch (err) {
    console.error("DATABASE ERROR:");
    console.error(err);
  }
})();

app.put("/mahasiswa/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { nim, nama, jurusan } = req.body;

    const result = await pool.query(
      `UPDATE mahasiswa
       SET nim = $1,
           nama = $2,
           jurusan = $3
       WHERE id = $4
       RETURNING *`,
      [nim, nama, jurusan, id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: "Gagal update mahasiswa",
    });
  }
});

app.get("/matakuliah", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM matakuliah ORDER BY id DESC"
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: "Gagal ambil data matakuliah",
    });
  }
});

app.post("/matakuliah", async (req, res) => {
  try {
    const { kode, nama, sks } = req.body;

    const result = await pool.query(
      `INSERT INTO matakuliah
       (kode, nama, sks)
       VALUES ($1,$2,$3)
       RETURNING *`,
      [kode, nama, sks]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: "Gagal simpan matakuliah",
    });
  }
});

app.put("/matakuliah/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { kode, nama, sks } = req.body;

    const result = await pool.query(
      `UPDATE matakuliah
       SET kode = $1,
           nama = $2,
           sks = $3
       WHERE id = $4
       RETURNING *`,
      [kode, nama, sks, id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: "Gagal update matakuliah",
    });
  }
});

app.delete("/matakuliah/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      "DELETE FROM matakuliah WHERE id = $1",
      [id]
    );

    res.json({
      message: "Matakuliah berhasil dihapus",
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: "Gagal hapus matakuliah",
    });
  }
});

app.listen(5000, () => {
  console.log(
    "Server running on port 5000"
  );
});