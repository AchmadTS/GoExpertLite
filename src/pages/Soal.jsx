import React, { useEffect, useState } from "react";

const BukuSoal = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const url = "http://localhost:3001/api/buku-sakti";

      const payload = {
        list_id_produk: [
          32708, 40268, 32853, 32933, 33069, 33805, 33070, 33695, 32777, 33257,
          32852, 33467, 33577, 33619, 33674, 33708, 33576, 102424, 102425,
          102426, 102427, 102428, 102429, 102430, 102431, 33520, 33296, 32796,
          39255, 40652, 33210, 42986, 33366, 38522, 39005, 102415, 102414,
          38734, 33468, 33295,
        ],
        no_register: "070120011601",
        tahun_ajaran: "2024/2025",
        id_sekolah: 0,
      };

      try {
        const response = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });
        const result = await response.json();
        const categories = Object.entries(result.data).map(
          ([kategoriName, soalArray]) => {
            const firstSoal = soalArray[0] || {};
            return {
              kategori: kategoriName,
              singkatan: firstSoal.singkatan || "",
              icon: firstSoal.icon_mapel_web || "",
              soal: soalArray,
            };
          }
        );
        setData(categories);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="w-full bg-gray-100 min-h-screen">
      <div className="w-full bg-red-600 text-white px-4 py-3 flex items-center justify-between">
        <div>
          <span className="font-bold text-lg">Buku Soal</span>
        </div>
        <select className="bg-white text-black px-3 py-3 rounded-lg">
          <option>Buku Sakti</option>
        </select>
      </div>
      <div className="p-4">
        <div className="flex justify-between text-gray-600 mb-4 border-b pb-2">
          <span className="font-semibold text-black border-b-2 border-black cursor-pointer">
            Latihan Extra
          </span>
          <span className="cursor-pointer">Empati Mandiri</span>
          <span className="cursor-pointer">Empati Wajib</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          {data.length > 0 ? (
            data.map((kategori, index) => (
              <div key={index} className="mb-6 w-full">
                <h2 className="text-lg font-bold flex items-center gap-2 text-black">
                  {kategori.icon && (
                    <img
                      src={kategori.icon}
                      alt={kategori.kategori}
                      className="w-6 h-6"
                    />
                  )}
                  {kategori.kategori}
                  <span className="text-gray-500 font-normal text-sm">
                    {" "}
                    Singkatan: {kategori.singkatan}
                  </span>
                </h2>
                {kategori.soal.map((soal, i) => (
                  <div
                    key={i}
                    className="bg-white shadow-md rounded-lg p-4 mt-2 border"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="bg-gray-200 px-2 py-1 rounded text-sm font-semibold inline-block mb-1">
                          {soal.kode_paket}
                        </span>
                        <p className="font-medium text-gray-700 text-sm">
                          {soal.deskripsi_paket}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          ~12 SMA UMUM
                        </p>
                        <p className="text-xs text-gray-500">
                          Berakhir pada: {soal.tanggal_kedaluwarsa}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-black">
                          {soal.jumlah_soal}
                        </p>
                        <span className="text-sm text-gray-500">SOAL</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))
          ) : (
            <p>Loading data...</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default BukuSoal;
