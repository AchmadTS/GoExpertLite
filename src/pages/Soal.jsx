import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import ArrowDropDownCircleIcon from "@mui/icons-material/ArrowDropDownCircle";
import ArrowDropDownOutlinedIcon from "@mui/icons-material/ArrowDropDownOutlined";

const listIdProduk = [
  32708, 40268, 32853, 32933, 33069, 33805, 33070, 33695, 32777, 33257, 32852,
  33467, 33577, 33619, 33674, 33708, 33576, 102424, 102425, 102426, 102427,
  102428, 102429, 102430, 102431, 33520, 33296, 32796, 39255, 40652, 33210,
  42986, 33366, 38522, 39005, 102415, 102414, 38734, 33468, 33295,
];

const endpointMap = {
  "buku-sakti": "http://192.168.117.112:3001/api/buku-sakti",
  76: "http://192.168.117.112:3001/api/buku-sakti",
  78: "http://192.168.117.112:3001/api/soal-koding",
  82: "http://192.168.117.112:3001/api/soal-referensi",
  16: "http://192.168.117.112:3001/api/soal-kuis",
  77: "http://192.168.117.112:3001/api/paket-intensif",
  80: "http://192.168.117.112:3001/api/soal-racing",
};

const CategoryCard = ({ kategori }) => {
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(false);
  const soalToDisplay = expanded ? kategori.soal : kategori.soal.slice(0, 2);

  return (
    <div className="mb-6 w-full">
      <div
        className="flex items-center cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        {kategori.icon && (
          <img
            src={kategori.icon}
            alt={kategori.kategori}
            className="w-6 h-6 mr-2"
          />
        )}
        <div className="flex flex-col">
          <h2 className="text-lg font-bold text-black">{kategori.kategori}</h2>
          <span className="text-gray-500 font-normal text-sm">
            Singkatan: {kategori.singkatan}
          </span>
        </div>
        {kategori.soal.length > 2 && (
          <div className="ml-auto flex items-center">
            {expanded ? (
              <ArrowDropDownCircleIcon className="transition-transform duration-200 rotate-180 text-red-600" />
            ) : (
              <ArrowDropDownOutlinedIcon className="transition-transform duration-200 text-black" />
            )}
          </div>
        )}
      </div>
      {soalToDisplay.map((soal, i) => (
        <div
          key={i}
          className="bg-white shadow-md rounded-lg p-4 mt-2 border cursor-pointer"
          onClick={() => {
            if (soal.nama_jenis_produk === "e-Latihan Ekstra") {
              navigate(`/dashboard/daftarBab/${soal.id_bundel}`);
            } else {
              navigate(`/dashboard/bundel/${soal.id_bundel}`);
            }
          }}
        >
          <div className="flex justify-between items-center">
            <div>
              <span className="bg-gray-200 px-2 py-1 rounded text-sm font-semibold inline-block mb-1">
                {soal.kode_paket}
              </span>
              <p className="font-medium text-gray-700 text-sm">
                {soal.deskripsi_bundel}
              </p>
              <p className="text-xs text-gray-500 mt-1">~12 SMA UMUM</p>
              <p className="text-xs text-gray-500">
                Berakhir pada: {soal.tanggal_kedaluwarsa}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xl font-bold text-black">{soal.jumlah_soal}</p>
              <span className="text-sm text-gray-500">SOAL</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const Soal = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const queryMenu = searchParams.get("menu");
  const [selectedMenu, setSelectedMenu] = useState(queryMenu || "buku-sakti");
  const [data, setData] = useState([]);
  const [menuBuku, setMenuBuku] = useState([]);

  useEffect(() => {
    if (queryMenu && queryMenu !== selectedMenu) {
      setSelectedMenu(queryMenu);
    }
  }, [queryMenu, selectedMenu]);

  useEffect(() => {
    const apiUrl =
      endpointMap[String(selectedMenu)] || endpointMap["buku-sakti"];
    const payload = {
      list_id_produk: listIdProduk,
      no_register: "070120011601",
      tahun_ajaran: "2024/2025",
      id_sekolah: 0,
    };

    const fetchData = async () => {
      try {
        const response = await fetch(apiUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const result = await response.json();
        if (!result.data) {
          throw new Error("Invalid data structure from API");
        }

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
        setData([]);
      }
    };

    fetchData();
  }, [selectedMenu]);

  useEffect(() => {
    const fetchMenu = async () => {
      const url =
        "https://api.ganeshaoperationexpert.com/buku-sakti/api/v1/buku-sakti/menu-buku-soal";
      const payload = { list_id_produk: listIdProduk };

      try {
        const response = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": "9bbdb53d-ddca-478c-aba6-716f0a36c124",
          },
          body: JSON.stringify(payload),
        });
        const result = await response.json();
        if (result.data) {
          const combinedMenu = [
            ...result.data.other_products.map((item) => ({
              id: item.id_jenis.toString(),
              nama: item.label,
            })),
            ...result.data.buku_sakti.map((item) => ({
              id: item.id_jenis.toString(),
              nama: item.label,
            })),
          ];

          const transformedMenu = combinedMenu.reduce((acc, item) => {
            if (
              ["Empati Wajib", "Empati Mandiri", "Latihan Extra"].includes(
                item.nama
              )
            ) {
              if (!acc.find((opt) => opt.nama === "Buku Sakti")) {
                acc.push({ id: "buku-sakti", nama: "Buku Sakti" });
              }
            } else {
              acc.push(item);
            }
            return acc;
          }, []);

          setMenuBuku(transformedMenu);
        }
      } catch (error) {
        console.error("Error fetching menu buku:", error);
      }
    };

    fetchMenu();
  }, []);

  const handleSelectChange = (e) => {
    const newValue = e.target.value;
    setSelectedMenu(newValue);
    navigate(`/dashboard/soal?menu=${newValue}`);
    window.location.reload();
  };

  return (
    <div className="w-full bg-gray-100 min-h-screen flex flex-col select-none">
      <div className="w-full bg-red-600 text-white px-4 py-3 flex items-center justify-between">
        <div>
          <span className="font-bold text-lg">Soal</span>
        </div>
        <select
          className="bg-white text-black px-3 py-3 rounded-lg"
          value={selectedMenu}
          onChange={handleSelectChange}
        >
          {menuBuku.length > 0 ? (
            menuBuku.map((item) => (
              <option key={item.id} value={item.id}>
                {item.nama}
              </option>
            ))
          ) : (
            <option>Loading...</option>
          )}
        </select>
      </div>
      <div className="p-4 flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          {data.length > 0 ? (
            data.map((kategori, index) => (
              <CategoryCard key={index} kategori={kategori} />
            ))
          ) : (
            <p>Loading data...</p>
          )}
        </div>
      </div>
      <footer className="w-full py-4 bg-gray-200 text-center text-sm text-gray-700">
        Developed By Achmad Tirto Sudiro &copy; 2025
      </footer>
    </div>
  );
};

export default Soal;
