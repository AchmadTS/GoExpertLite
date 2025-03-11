import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ArrowBackIosOutlinedIcon from "@mui/icons-material/ArrowBackIosOutlined";
import ArrowDropDownCircle from "@mui/icons-material/ArrowDropDownCircle";
import ArrowDropDownOutlined from "@mui/icons-material/ArrowDropDownOutlined";

const listIdProduk = [
  32708, 40268, 32853, 32933, 33069, 33805, 33070, 33695, 32777, 33257, 32852,
  33467, 33577, 33619, 33674, 33708, 33576, 102424, 102425, 102426, 102427,
  102428, 102429, 102430, 102431, 33520, 33296, 32796, 39255, 40652, 33210,
  42986, 33366, 38522, 39005, 102415, 102414, 38734, 33468, 33295,
];

const DaftarBab = () => {
  const { id_bundel } = useParams();
  const navigate = useNavigate();
  const [babData, setBabData] = useState([]);
  const [expandedBab, setExpandedBab] = useState(null);
  const [menuBuku, setMenuBuku] = useState([]);
  const [selectedMenu, setSelectedMenu] = useState("buku-sakti");

  useEffect(() => {
    if (!id_bundel) return;
    const fetchBabData = async () => {
      try {
        const url = `https://api.ganeshaoperationexpert.com/buku-sakti/mobile/v2/daftar-bab/${id_bundel}`;
        const response = await fetch(url, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": "9bbdb53d-ddca-478c-aba6-716f0a36c124",
          },
        });
        const result = await response.json();
        if (result.data) {
          setBabData(result.data);
        }
      } catch (error) {
        console.error("Error fetching bab data:", error);
      }
    };

    fetchBabData();
  }, [id_bundel]);

  const toggleBab = (babUtama) => {
    setExpandedBab(expandedBab === babUtama ? null : babUtama);
  };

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
    window.location.reload();
  };

  return (
    <div className="w-full bg-gray-100 min-h-screen flex flex-col select-none">
      <div className="w-full bg-red-600 text-white px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ArrowBackIosOutlinedIcon
            className="cursor-pointer"
            onClick={() => navigate("/dashboard/soal?menu=buku-sakti")}
          />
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
        {babData.length > 0 ? (
          <div className="grid grid-cols-1 gap-2 w-full">
            {babData.map((item, index) => (
              <div key={index} className="bg-white shadow rounded">
                <div
                  className="px-4 py-3 flex justify-between items-center cursor-pointer"
                  onClick={() => toggleBab(item.bab_utama)}
                >
                  <div>
                    <p className="font-semibold">{item.bab_utama}</p>
                    <p className="text-sm text-gray-600">
                      Jumlah Bab dan Sub-Bab: {item.info?.length || 0}
                    </p>
                  </div>
                  {expandedBab === item.bab_utama ? (
                    <ArrowDropDownCircle className="text-red-600 transform rotate-180" />
                  ) : (
                    <ArrowDropDownOutlined className="text-black transform" />
                  )}
                </div>

                {expandedBab === item.bab_utama && (
                  <div className="bg-gray-50 p-3">
                    {item.info.map((subItem, subIndex) => (
                      <div
                        key={subIndex}
                        className="border-b py-2 flex justify-between items-center cursor-pointer hover:bg-gray-200 transition"
                        onClick={() =>
                          navigate(
                            `/dashboard/subBab/${subItem.id_bundel}/${subItem.kode_bab}`
                          )
                        }
                      >
                        <p className="text-sm">
                          ({subItem.kode_bab}) ~ {subItem.nama_bab}
                        </p>
                        <div className="flex flex-col items-center">
                          <p className="text-base font-semibold">
                            {subItem.jumlah_soal}
                          </p>
                          <p className="text-xs text-gray-500">SOAL</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p>Loading data...</p>
        )}
      </div>
      <footer className="w-full py-4 bg-gray-200 text-center text-sm text-gray-700">
        Developed By Achmad Tirto Sudiro &copy; 2025
      </footer>
    </div>
  );
};
export default DaftarBab;
