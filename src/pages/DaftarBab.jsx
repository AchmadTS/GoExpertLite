import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ArrowDropDownCircleIcon from "@mui/icons-material/ArrowDropDownCircle";

const listIdProduk = [
  32708, 40268, 32853, 32933, 33069, 33805, 33070, 33695, 32777, 33257, 32852,
  33467, 33577, 33619, 33674, 33708, 33576, 102424, 102425, 102426, 102427,
  102428, 102429, 102430, 102431, 33520, 33296, 32796, 39255, 40652, 33210,
  42986, 33366, 38522, 39005, 102415, 102414, 38734, 33468, 33295,
];

const DaftarBab = () => {
  const [selectedMenu, setSelectedMenu] = useState("buku-sakti");
  const [menuBuku, setMenuBuku] = useState([]);
  const navigate = useNavigate();

  const babData = [
    { name: "EJAAN", total: 4 },
    { name: "MORFOLOGI", total: 4 },
    { name: "PARAGRAF", total: 22 },
    { name: "PRAGMATIK", total: 6 },
    { name: "SASTRA", total: 10 },
    { name: "SEMANTIK", total: 5 },
    { name: "SINTAKSIS", total: 3 },
  ];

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
          if (!selectedMenu && transformedMenu.length > 0) {
            setSelectedMenu(transformedMenu[0].id);
          }
        }
      } catch (error) {
        console.error("Error fetching menu buku:", error);
      }
    };

    fetchMenu();
  }, [selectedMenu]);

  const handleSelectChange = (e) => {
    const newValue = e.target.value;
    setSelectedMenu(newValue);
    navigate(`/dashboard/soal?menu=${newValue}`);
  };

  return (
    <div className="w-full bg-gray-100 min-h-screen flex flex-col">
      <div className="w-full bg-red-600 text-white px-4 py-3 flex items-center justify-between">
        <div>
          <span className="font-bold text-lg">Buku Soal</span>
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
        <div className="flex justify-between text-gray-600 mb-4 border-b pb-2">
          <span className="font-semibold text-black border-b-2 border-black cursor-pointer">
            Latihan Extra
          </span>
          <span className="cursor-pointer">Empati Mandiri</span>
          <span className="cursor-pointer">Empati Wajib</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-1 gap-2 w-full">
          {babData.map((item, index) => (
            <div
              key={index}
              className="bg-white px-4 py-3 shadow rounded flex justify-between items-center"
            >
              <div>
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-gray-600">
                  Jumlah Bab dan Sub-Bab: {item.total}
                </p>
              </div>
              <ArrowDropDownCircleIcon className="text-gray-400" />
            </div>
          ))}
        </div>
      </div>
      <footer className="w-full py-4 bg-gray-200 text-center text-sm text-gray-700">
        Developed By Achmad Tirto Sudiro &copy; 2025
      </footer>
    </div>
  );
};

export default DaftarBab;
