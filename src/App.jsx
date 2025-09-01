import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function App() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    musteriAdi: "",
    teklifTarihi: "",
    teklifUcreti: "",
    teslimSuresi: "",
    ekUcretler: {
      alanAdi: "15 TL",
      logo: "5000 TL + KDV",
      destekModulu: "7500 TL + KDV",
      icerikGelistirme: "10000 TL + KDV",
      ekstraDil: "10000 TL",
      sosyalMedya: "15000 TL + KDV / Ay",
      reklam: "15000 TL + KDV / Ay",
      googleAds: "10000 TL + KDV / Ay",
      seo: "10000 TL + KDV / Ay",
    },
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleEkUcretChange = (key, value) => {
    setFormData({
      ...formData,
      ekUcretler: {
        ...formData.ekUcretler,
        [key]: value,
      },
    });
  };

  const handleSubmit = () => {
    navigate("/proje-teklif", { state: formData });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10 flex flex-col md:flex-row gap-10">
      {/* Sol taraf - Form */}
      <div className="flex-1 bg-white p-6 rounded-xl shadow">
        <h1 className="text-2xl font-bold mb-4">Proje Teklif Formu</h1>
        <input
          className="w-full p-2 border rounded mb-3"
          name="musteriAdi"
          placeholder="Müşteri Adı"
          value={formData.musteriAdi}
          onChange={handleChange}
        />
        <input
          className="w-full p-2 border rounded mb-3"
          name="teklifTarihi"
          placeholder="Teklif Tarihi"
          type="date"
          value={formData.teklifTarihi}
          onChange={handleChange}
        />
        <input
          className="w-full p-2 border rounded mb-3"
          name="teklifUcreti"
          placeholder="Teklif Ücreti"
          value={formData.teklifUcreti}
          onChange={handleChange}
        />
        <input
          className="w-full p-2 border rounded mb-3"
          name="teslimSuresi"
          placeholder="Proje Teslim Süresi"
          value={formData.teslimSuresi}
          onChange={handleChange}
        />

        <button
          onClick={handleSubmit}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Teklifi Oluştur
        </button>
      </div>

      {/* Sağ taraf - Ek Ücretler Yönetim Paneli */}
      <div className="flex-1 bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-bold mb-4">Ek Ücretler</h2>
        {Object.entries(formData.ekUcretler).map(([key, value]) => (
          <div key={key} className="mb-3">
            <label className="block text-sm font-medium capitalize mb-1">
              {key}
            </label>
            <input
              className="w-full p-2 border rounded"
              value={value}
              onChange={(e) => handleEkUcretChange(key, e.target.value)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
