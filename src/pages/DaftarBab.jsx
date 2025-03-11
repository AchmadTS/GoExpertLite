import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ArrowBackIosOutlinedIcon from "@mui/icons-material/ArrowBackIosOutlined";
import ArrowDropDownCircleIcon from "@mui/icons-material/ArrowDropDownCircle";

const DaftarBab = () => {
  const { id_bundel } = useParams();
  const navigate = useNavigate();
  const [babData, setBabData] = useState([]);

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
        console.log("Fetched bab data:", result);
        if (result.data) {
          setBabData(result.data);
        }
      } catch (error) {
        console.error("Error fetching bab data:", error);
      }
    };

    fetchBabData();
  }, [id_bundel]);

  return (
    <div className="w-full bg-gray-100 min-h-screen flex flex-col select-none">
      <div className="w-full bg-red-600 text-white px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ArrowBackIosOutlinedIcon
            className="cursor-pointer"
            onClick={() => navigate("/dashboard/soal?menu=buku-sakti")}
          />
          <span className="font-bold text-lg">Daftar Bab</span>
        </div>
      </div>
      <div className="p-4 flex-1">
        {babData.length > 0 ? (
          <div className="grid grid-cols-1 gap-2 w-full">
            {babData.map((item, index) => (
              <div
                key={index}
                className="bg-white px-4 py-3 shadow rounded flex justify-between items-center cursor-pointer"
                onClick={() => {
                  console.log(`Clicked bab utama: ${item.bab_utama}`);
                }}
              >
                <div>
                  <p className="font-semibold">{item.bab_utama}</p>
                  <p className="text-sm text-gray-600">
                    Jumlah Bab dan Sub-Bab: {item.info?.length || 0}
                  </p>
                </div>
                <ArrowDropDownCircleIcon className="text-gray-400" />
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
