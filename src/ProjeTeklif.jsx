import { useLocation } from "react-router-dom";

export default function ProjeTeklif() {
    const { state } = useLocation();
    if (!state) return <p>Formdan veri gelmedi.</p>;

    const {
        musteriAdi,
        teklifTarihi,
        teklifUcreti,
        teslimSuresi,
        ekUcretler,
    } = state;

    // ——— İçerik listeleri ———
    const sunduklarimiz = [
        {
            baslik: "Özgün ve Modern Arayüz (Şablon) Tasarımı",
            aciklama:
                "Markanıza uygun, kullanıcı dostu ve modern bir tasarım sunuyoruz.",
        },
        {
            baslik: "Responsive (Tam Mobil Uyum) Desteği",
            aciklama:
                "Web siteniz tüm cihazlarda sorunsuz görüntülenecek şekilde hazırlanır.",
        },
        {
            baslik: "SEO Uyumlu URL (Link) Yapısı",
            aciklama:
                "Arama motorlarında üst sıralara çıkmanızı kolaylaştıracak URL yapısı oluşturulur.",
        },
        {
            baslik: "Site İçi SEO Optimizasyonu",
            aciklama:
                "İçerikleriniz arama motoru uyumlu hale getirilir ve görünürlüğünüz artırılır.",
        },
        {
            baslik: "Bağımsız Sunucu/Hosting Kurulumu (1 yıl ücretsiz)",
            aciklama:
                "Web siteniz için güvenilir ve hızlı bir sunucu kurulumu yapılır, ilk yıl ücretsizdir.",
        },
        {
            baslik: "Google Araçları Entegrasyonu",
            aciklama:
                "Google Analytics vb. araçlarla performans ve ziyaretçi takibi sağlanır.",
        },
        {
            baslik: "Gelişmiş Site İstatistikleri",
            aciklama:
                "Ziyaretçi davranışları ve site performansı detaylı raporlarla sunulur.",
        },
        {
            baslik: "Güçlendirilmiş sayfa yükleme hızı",
            aciklama:
                "Açılış ve sayfa geçiş hızları optimize edilerek kullanıcı deneyimi iyileştirilir.",
        },
        {
            baslik: "Teknik Servis",
            aciklama:
                "Olası sorunlarda teknik destek ve bakım hizmeti sağlanır.",
        },
        {
            baslik: "Canlı Düzenleme Modu Entegrasyonu",
            aciklama:
                "Panel üzerinden içeriklerinizi kolayca düzenlemenize imkan tanır.",
        },
        {
            baslik: "Bilgi ve Danışmanlık Hizmetleri",
            aciklama:
                "Proje sürecinde uzman desteği ve danışmanlık sağlanır.",
        },
        {
            baslik: "Dinamik Sayfalar",
            aciklama:
                "İçeriğinizin sürekli güncellenebileceği, yönetilebilir sayfalar geliştirilir.",
        },
    ];

    const onemliBilgilendirmeler = [
        "Teklif aşamasında 2’den fazla ek hizmet talebiniz olursa, bu hizmetler proje bedeline %20 indirimli eklenir. İndirim yalnız teklif aşamasında geçerlidir.",
        "Proje başlangıcında ön ödeme alınır; kalan kısım proje tamamlanıp onayınızın ardından, yayına alma öncesinde talep edilir. Ön ödeme, proje başladıktan sonra iade edilmez.",
        "Teslim süresi proje onayı, ön ödeme ve gerekli içeriklerin temini ile başlar; müşteri kaynaklı gecikmeler teslim süresine dahil değildir.",
        "Teklif 15 gün boyunca geçerlidir; süre bitiminde fiyatlar güncellenebilir.",
        "Domain, hosting, SSL, logo/kurumsal kimlik, reklam yönetimi, SEO vb. ek hizmetler proje bedeline dahil değildir; ayrıca ücretlendirilir.",
        "Sitenin alt bilgisinde (footer) imzamız yer alır; kaldırılması istenirse proje maliyetinin en az üçte biri kadar ek ücret talep edilir.",
        "Müşteri bilgileri ve materyalleri gizli tutulur; üçüncü kişilerle paylaşılmaz.",
    ];

    const ekUcretlerAciklama = {
        alanAdi:
            "Alan adı, web sitenizin internetteki kimliğini sağlar ve markanızı temsil eder.",
        logo:
            "Markanıza özel profesyonel logo tasarlanır ve kurumsal algınızı güçlendirir.",
        destekModulu:
            "Ziyaretçilerle canlı sohbet kurmanızı sağlayan gelişmiş destek modülü entegre edilir.",
        icerikGelistirme:
            "Mevcut içerikleriniz düzenlenir, güncellenir ve dönüşüme uygun hale getirilir.",
        ekstraDil:
            "Web siteniz çok dilli yapıya kavuşturulur; dil anahtarlama ve çeviri altyapısı kurulur.",
        sosyalMedya:
            "Sosyal medya hesaplarınız planlı içerik ve raporlamayla profesyonelce yönetilir.",
        reklam:
            "Sosyal platformlarda reklam kampanyaları kurgulanır, optimize edilir ve raporlanır.",
        googleAds:
            "Google Ads kampanyaları yönetilir; hedef kitleye verimli erişim sağlanır.",
        seo:
            "Arama motoru optimizasyonu ile organik görünürlüğünüz ve sıralamanız artırılır.",
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl overflow-hidden">
                {/* Header */}
                <div className="bg-blue-600 text-white text-center py-6">
                    <h1 className="text-3xl font-bold tracking-wide">Proje Teklifi</h1>
                </div>

                <div className="p-8 space-y-10">
                    {/* Üst Bilgiler (4 kutu) */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
                        <div className="bg-blue-50 p-6 rounded-lg shadow">
                            <p className="text-gray-600 font-semibold mb-2">Müşteri Adı</p>
                            <p className="text-xl font-bold text-blue-700 break-words">
                                {musteriAdi || "-"}
                            </p>
                        </div>
                        <div className="bg-blue-50 p-6 rounded-lg shadow">
                            <p className="text-gray-600 font-semibold mb-2">Teklif Tarihi</p>
                            <p className="text-xl font-bold text-gray-800">
                                {teklifTarihi || "-"}
                            </p>
                        </div>
                        <div className="bg-blue-50 p-6 rounded-lg shadow">
                            <p className="text-gray-600 font-semibold mb-2">Teklif Ücreti</p>
                            <p className="text-xl font-bold text-green-600">
                                {teklifUcreti || "-"} TL
                            </p>
                        </div>
                        <div className="bg-blue-50 p-6 rounded-lg shadow">
                            <p className="text-gray-600 font-semibold mb-2">Teslim Süresi</p>
                            <p className="text-xl font-bold text-purple-600">
                                {teslimSuresi || "-"} İş Günü
                            </p>
                        </div>
                    </div>

                    {/* Sunduklarımız */}
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-blue-700">
                            Sunduklarımız
                        </h2>
                        <div className="bg-gray-50 rounded-lg p-6 space-y-4">
                            {sunduklarimiz.map((item, idx) => (
                                <div key={idx}>
                                    <p className="font-semibold">{item.baslik}</p>
                                    <p className="text-gray-600 text-sm">{item.aciklama}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Önemli Bilgilendirmeler */}
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-blue-700">
                            Önemli Bilgilendirmeler
                        </h2>
                        <div className="bg-gray-50 rounded-lg p-6">
                            <ul className="list-disc list-inside space-y-2 text-gray-700 text-sm">
                                {onemliBilgilendirmeler.map((item, idx) => (
                                    <li key={idx}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    </section>

                    {/* Ek Ücretler */}
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-blue-700">
                            Ek Ücretler
                        </h2>
                        <div className="bg-gray-50 rounded-lg p-6 space-y-4">
                            {Object.entries(ekUcretler || {}).map(([key, value]) => (
                                <div key={key}>
                                    <p className="font-semibold capitalize">
                                        {key}: <span className="text-blue-600">{value}</span>
                                    </p>
                                    <p className="text-gray-600 text-sm">
                                        {ekUcretlerAciklama[key] || ""}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Footer */}
                <div className="bg-blue-600 text-white text-center py-4">
                    <p className="italic">
                        Bu fiyatlar 3 ay geçerlidir.
                        <br />
                        Teşekkürler.
                    </p>
                </div>
            </div>
        </div>
    );
}
