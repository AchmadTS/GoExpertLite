import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import StarPurple500Outlined from "@mui/icons-material/StarPurple500Outlined";
import CheckCircleOutlineOutlined from "@mui/icons-material/CheckCircleOutlineOutlined";
import ArrowBackIosOutlinedIcon from "@mui/icons-material/ArrowBackIosOutlined";
import ArrowDropDownOutlined from "@mui/icons-material/ArrowDropDownOutlined";
import ChevronLeftOutlined from "@mui/icons-material/ChevronLeftOutlined";
import NavigateNextOutlined from "@mui/icons-material/NavigateNextOutlined";

const SubBab = () => {
  const { id_bundel, kode_bab } = useParams();
  const navigate = useNavigate();
  const numberListRef = useRef(null);
  const [subBabData, setSubBabData] = useState([]);
  const [selectedSoalIndex, setSelectedSoalIndex] = useState(0);
  const [solvedQuestions, setSolvedQuestions] = useState([]);
  const [showSolution, setSolutions] = useState("");
  const currentSoal = subBabData[selectedSoalIndex] || {};
  const [showNumberList, setShowNumberList] = useState(false);
  const [loading, setLoading] = useState(true);
  const baseMediaUrlWacana =
    "https://assets.ganeshaoperationexpert.com/banksoal/media/";
  const baseMediaUrl =
    "https://assets.ganeshaoperationexpert.com/banksoal/media";

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!id_bundel || !kode_bab) {
          throw new Error("ID Bundel atau Kode Bab tidak ditemukan");
        }

        const response = await fetch(
          `https://api.ganeshaoperationexpert.com/buku-sakti/mobile/v2/soal/bundel/${id_bundel}/${kode_bab}`,
          {
            method: "GET",
            headers: {
              "x-api-key": "9bbdb53d-ddca-478c-aba6-716f0a36c124",
            },
          }
        );

        if (!response.ok) {
          throw new Error("Gagal mengambil data dari API");
        }

        const data = await response.json();
        // console.log("Data dari API:", data);

        if (Array.isArray(data.data) && data.data.length > 0) {
          setSubBabData(data.data);
        } else {
          setSubBabData([]);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id_bundel, kode_bab]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        numberListRef.current &&
        !numberListRef.current.contains(event.target)
      ) {
        setShowNumberList(false);
      }
    }

    if (showNumberList) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showNumberList]);

  const handleShowSolution = async () => {
    if (!currentSoal.id_soal) return;
    try {
      const response = await fetch(
        `https://api.ganeshaoperationexpert.com/buku-sakti/mobile/v1/solusi-mobile/solusi/${currentSoal.id_soal}`,
        {
          method: "GET",
          headers: {
            "x-api-key": "9bbdb53d-ddca-478c-aba6-716f0a36c124",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Gagal mengambil solusi");
      }

      const data = await response.json();
      let solusiText = data.data?.solusi || "";
      let theKingText = data.data?.the_king || "";
      solusiText = solusiText.replace(/{{root_media}}/g, baseMediaUrl);
      theKingText = theKingText.replace(/{{root_media}}/g, baseMediaUrl);
      setSolutions((prev) => ({
        ...prev,
        [currentSoal.id_soal]: `${theKingText} <br> ${solusiText}`,
      }));

      setSolvedQuestions((prev) =>
        Array.isArray(prev)
          ? [...new Set([...prev, currentSoal.id_soal])]
          : [currentSoal.id_soal]
      );
    } catch (error) {
      console.error("Error fetching solusi:", error);
    }
  };

  const wacanaWithImages = currentSoal.wacana?.replace(
    /{{root_media}}/g,
    baseMediaUrlWacana
  );

  const soalWithImages = currentSoal.soal?.replace(
    /{{root_media}}/g,
    baseMediaUrl
  );

  const replaceRootMedia = (text) => {
    if (!text) return "";
    return text.replace(/\{\{\s*root_media\s*\}\}/g, baseMediaUrl);
  };

  if (loading) {
    return <p className="text-center mt-10">Memuat soal...</p>;
  }

  if (!subBabData) {
    return <p className="text-center mt-10">Tidak ada data tersedia.</p>;
  }

  const prevSoal = () => {
    if (selectedSoalIndex > 0) {
      setSelectedSoalIndex((prevIndex) => prevIndex - 1);
    }
  };

  const nextSoal = () => {
    if (selectedSoalIndex < subBabData.length - 1) {
      setSelectedSoalIndex((prevIndex) => prevIndex + 1);
    }
  };

  return (
    <div className="w-full min-h-screen bg-gray-100 flex relative">
      <div className="w-1/4 bg-red-600 text-white p-5 hidden md:block">
        <h3 className="font-bold text-lg">Mata Uji Saat Ini</h3>
        <p className="text-sm">
          {subBabData?.[selectedSoalIndex]?.nama_kelompok_ujian ||
            "Nama kelompok tidak tersedia"}
        </p>
        <div className="flex justify-center my-2">
          {[...Array(5)].map((_, i) => (
            <StarPurple500Outlined
              key={i}
              className={`w-12 h-12 ${
                i < (subBabData?.[selectedSoalIndex]?.tingkat_kesulitan || 0)
                  ? "text-yellow-400"
                  : "text-gray-300"
              }`}
            />
          ))}
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-md mt-4 max-h-[70vh] overflow-y-auto scrollbar-hidden">
          <div className="grid grid-cols-5 gap-3">
            {Array.isArray(subBabData) && subBabData.length > 0 ? (
              subBabData.map((soal, index) => (
                <div
                  key={soal.id_soal}
                  className={`w-14 h-14 flex items-center justify-center rounded-full cursor-pointer border text-lg font-semibold ${
                    solvedQuestions.includes(soal.id_soal)
                      ? "bg-gray-500 text-white border-gray-500"
                      : index === selectedSoalIndex
                      ? "bg-white text-red-600 border-red-600"
                      : "text-black border-gray-300"
                  }`}
                  onClick={() => setSelectedSoalIndex(index)}
                >
                  {soal.nomor_soal}
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500">
                Tidak ada soal tersedia
              </p>
            )}
          </div>
        </div>
      </div>
      <div className="w-full md:w-3/4 p-6 max-h-screen overflow-auto scrollbar-hide">
        {subBabData.length > 0 ? (
          <div className="bg-red-600 text-white px-4 py-6 flex flex-col items-center rounded-xl shadow-md w-full">
            <div className="flex items-center justify-between w-full px-2">
              <div className="flex items-center gap-2">
                <ArrowBackIosOutlinedIcon
                  className="w-5 h-5 cursor-pointer"
                  onClick={() => navigate(`/dashboard/daftarBab/${id_bundel}`)}
                />
                <h2 className="font-bold text-md">
                  {subBabData[0]?.nama_kelompok_ujian || "Tidak ada data"}
                </h2>
              </div>
              <div
                className="flex items-center gap-2 cursor-pointer md:hidden"
                onClick={() => setShowNumberList(!showNumberList)}
              >
                <span className="text-sm font-semibold">
                  No {subBabData[selectedSoalIndex]?.nomor_soal || 0}/
                  {subBabData.length > 0
                    ? subBabData[subBabData.length - 1].nomor_soal
                    : 0}
                </span>
                <ArrowDropDownOutlined className="w-6 h-6" />
              </div>
            </div>
            <div className="flex mt-2 md:hidden">
              {[...Array(5)].map((_, i) => (
                <StarPurple500Outlined
                  key={i}
                  className={`w-6 h-6 ${
                    i < (subBabData[selectedSoalIndex]?.tingkat_kesulitan || 0)
                      ? "text-amber-300"
                      : "text-white"
                  }`}
                />
              ))}
            </div>
          </div>
        ) : (
          <p className="text-center text-gray-500">Memuat data...</p>
        )}
        {showNumberList && (
          <div
            ref={numberListRef}
            className="absolute top-20 left-1/2 transform -translate-x-1/2 bg-white shadow-lg rounded-xl p-4 w-80 z-50 md:hidden 
                  max-h-[27vh] overflow-y-auto scrollbar-hide"
          >
            <div className="grid grid-cols-6 gap-2">
              {Array.isArray(subBabData) && subBabData.length > 0 ? (
                subBabData.map((soal, index) => (
                  <button
                    key={soal.id_soal}
                    className={`w-10 h-10 flex items-center justify-center rounded-full border transition-all duration-300 ${
                      showSolution.includes(soal.id_soal)
                        ? "bg-gray-400 text-white border-gray-400"
                        : index === selectedSoalIndex
                        ? "bg-gray-800 text-white"
                        : "bg-white text-black border-gray-300"
                    }`}
                    onClick={() => setSelectedSoalIndex(index)}
                  >
                    {soal.nomor_soal}
                  </button>
                ))
              ) : (
                <p className="text-center text-gray-500">
                  Tidak ada soal tersedia
                </p>
              )}
            </div>
          </div>
        )}
        <div className="bg-white p-6 rounded-2xl shadow mt-4">
          {wacanaWithImages && (
            <div className="mb-4">
              <p
                className="text-gray-800 text-base"
                dangerouslySetInnerHTML={{ __html: wacanaWithImages }}
              />
              {!wacanaWithImages.includes("<img") && currentSoal.wacana_img && (
                <img
                  src={decodeURIComponent(currentSoal.wacana_img?.trim())}
                  alt="Wacana"
                  className="mt-2 max-w-full mx-auto rounded-lg shadow-md"
                  onError={(e) => {
                    console.error("Gagal load gambar:", currentSoal.wacana_img);
                    e.target.style.display = "none";
                  }}
                />
              )}
            </div>
          )}

          {soalWithImages ? (
            <div className="mt-4">
              <p
                className="text-gray-800 text-base"
                dangerouslySetInnerHTML={{ __html: soalWithImages }}
              />
              {currentSoal.soal_img && !soalWithImages.includes("<img") && (
                <img
                  src={currentSoal.soal_img}
                  alt="Soal"
                  className="mt-2 max-w-full mx-auto rounded-lg shadow-md"
                  onError={(e) => {
                    e.target.style.display = "none";
                    console.warn(
                      "Gagal load gambar soal:",
                      currentSoal.soal_img
                    );
                  }}
                />
              )}
            </div>
          ) : (
            <p className="text-gray-500 text-center">Soal tidak tersedia</p>
          )}

          {currentSoal.tipe_soal === "PBT" && currentSoal.opsi && (
            <div className="overflow-x-auto mt-6">
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-red-600 text-white">
                    {currentSoal.opsi.kolom.map((kolom, index) => (
                      <th
                        key={index}
                        className="border border-gray-300 px-4 py-2"
                      >
                        {kolom.judul}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {currentSoal.opsi.opsi.map((item, index) => {
                    const key = Object.keys(item)[0];
                    const isSolutionShown =
                      showSolution[currentSoal.id_soal] !== undefined;

                    return (
                      <tr
                        key={index}
                        className={`text-center transition-all duration-300 ${isSolutionShown}`}
                      >
                        <td
                          className="border border-gray-300 px-4 py-2 text-left"
                          dangerouslySetInnerHTML={{ __html: item[key].text }}
                        />
                        {item[key].jawaban.map((jawaban, idx) => (
                          <td
                            key={idx}
                            className="border border-gray-300 px-4 py-2 text-center"
                          >
                            <input
                              type="radio"
                              name={`jawaban_${index}`}
                              value={jawaban.urut}
                              checked={
                                isSolutionShown ? jawaban.jawaban : false
                              }
                              disabled
                              className="hidden peer"
                            />
                            <div className="flex justify-center items-center">
                              <div
                                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                                  jawaban.jawaban
                                    ? "border-gray-300"
                                    : "border-gray-300"
                                }`}
                              >
                                {isSolutionShown && jawaban.jawaban && (
                                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                )}
                              </div>
                            </div>
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {currentSoal.tipe_soal === "PGB" && (
            <div className="mt-4">
              {currentSoal?.opsi?.opsi &&
              Array.isArray(currentSoal.opsi.opsi) ? (
                currentSoal.opsi.opsi.map((option, index) => {
                  const key = Object.keys(option)[0];
                  const value = option[key];
                  const opsiWithImages = replaceRootMedia(value.text);

                  return (
                    <div
                      key={index}
                      className={`relative flex items-center justify-between text-left md:p-5 p-3 my-5 mb-1 rounded-3xl cursor-pointer shadow-md border transition-all duration-300 ${
                        showSolution[currentSoal.id_soal] &&
                        (value.bobot > 0 || Number(value.bobot) > 0)
                          ? "bg-red-500 text-white border-red-500"
                          : "bg-white border-gray-300"
                      }`}
                      style={{ paddingRight: "50px" }}
                    >
                      {/<img\s/.test(opsiWithImages) ? (
                        <img
                          src={opsiWithImages.match(/src=['"]([^'"]+)['"]/)[1]}
                          alt="Opsi Gambar"
                          className="max-w-full h-auto mx-auto"
                        />
                      ) : (
                        <span
                          className="text-base flex-1"
                          dangerouslySetInnerHTML={{ __html: opsiWithImages }}
                        />
                      )}

                      {showSolution[currentSoal.id_soal] &&
                        (value.bobot > 0 || Number(value.bobot) > 0) && (
                          <CheckCircleOutlineOutlined
                            className="text-green-500"
                            style={{
                              fontSize: "25px",
                              width: "25px",
                              height: "25px",
                              position: "absolute",
                              right: "15px",
                            }}
                          />
                        )}
                    </div>
                  );
                })
              ) : (
                <p className="text-gray-500 text-center">
                  Tidak ada opsi tersedia
                </p>
              )}
            </div>
          )}

          {currentSoal.tipe_soal === "PBCT" && (
            <div className="mt-4">
              {currentSoal?.opsi?.opsi &&
              Array.isArray(currentSoal.opsi.opsi) ? (
                currentSoal.opsi.opsi.map((option, index) => {
                  const key = Object.keys(option)[0];
                  const value = option[key];
                  const opsiWithImages = replaceRootMedia(value);

                  return (
                    <div
                      key={index}
                      className={`relative flex items-center justify-between text-left md:p-5 p-3 my-5 mb-1 rounded-3xl cursor-pointer shadow-md border transition-all duration-300 ${
                        showSolution[currentSoal.id_soal] &&
                        currentSoal.opsi.kunci.includes(key)
                          ? "bg-red-500 text-white border-red-500"
                          : "bg-white border-gray-300"
                      }`}
                      style={{ paddingRight: "50px" }}
                    >
                      {/<img\s/.test(opsiWithImages) ? (
                        <img
                          src={opsiWithImages.match(/src=['"]([^'"]+)['"]/)[1]}
                          alt="Opsi Gambar"
                          className="max-w-full h-auto mx-auto"
                        />
                      ) : (
                        <span
                          className="text-base flex-1"
                          dangerouslySetInnerHTML={{ __html: opsiWithImages }}
                        />
                      )}

                      <input
                        type="checkbox"
                        name={`jawaban_${index}`}
                        value={key}
                        disabled
                        checked={
                          showSolution[currentSoal.id_soal]
                            ? currentSoal.opsi.kunci.includes(key)
                            : false
                        }
                        className="hidden peer"
                      />

                      {showSolution[currentSoal.id_soal] &&
                        currentSoal.opsi.kunci.includes(key) && (
                          <CheckCircleOutlineOutlined
                            className="text-green-500"
                            style={{
                              fontSize: "25px",
                              width: "25px",
                              height: "25px",
                              position: "absolute",
                              right: "15px",
                            }}
                          />
                        )}
                    </div>
                  );
                })
              ) : (
                <p className="text-gray-500 text-center">
                  Tidak ada opsi tersedia
                </p>
              )}
            </div>
          )}
        </div>
        <div className="mb-15">
          <div className="fixed bottom-0 left-0 md:left-1/2 md:mx-1.5 transform md:-translate-x-1/3 w-full md:w-[72%] bg-white shadow-md rounded-t-2xl py-3 flex items-center justify-center gap-4 px-4">
            <ChevronLeftOutlined
              className="w-16 h-16 text-red-500 cursor-pointer"
              onClick={prevSoal}
            />
            <NavigateNextOutlined
              className="w-16 h-16 text-red-500 cursor-pointer"
              onClick={nextSoal}
            />
          </div>
          <div className="flex justify-center md:mt-[1.5%]">
            <button
              className="bg-red-500 text-white px-6 py-3 mt-5 rounded-2xl shadow-md text-center w-full max-w-xs cursor-pointer"
              onClick={handleShowSolution}
            >
              Tampilkan Solusi
            </button>
          </div>
          {showSolution[currentSoal.id_soal] && (
            <div
              dangerouslySetInnerHTML={{
                __html: showSolution[currentSoal.id_soal],
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default SubBab;
