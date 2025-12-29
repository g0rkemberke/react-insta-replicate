# Gün Projesi: Gönderiler Component'inde Bug

Takım olarak çalışınca dikkatli olmak gerekiyor. Genelde projede yapabileceklerimiz belli izinlere bağlı oluyor. Ama bir şekilde takımında bir şeyler yanlış ayarlanmış. Ekibe yeni katılan bir stajyer bir yerde kodlarda hatalı bir değişiklik yapabilmiş. Bu yüzden de uygulama düzgün çalışmıyor.

Sorun gönderiler componentinde gibi duruyor.
Normalde, Gonderiler component'i gönderiler state'indeki array'i map'leyerek her item için Gonderi component'ini render ediyor.

Proplemi nasıl düzeltebilirsin?

- İpucu: \`.map()\` metoduna bakabilirsin
- İpucu: \`.map()\` yapınca oluşan element'e key atribute'u eklemeyi unutma. Uygulama hata vermez ama console'a hata basar.
📸 InstaReact: Functional Social Feed
Bu proje, modern React tekniklerini kullanarak geliştirilmiş, dinamik verilere sahip bir sosyal medya akışı (Instagram klonu) uygulamasıdır. Bileşen tabanlı (component-based) mimariyi ve React Hooks kullanımını pekiştirmek amacıyla geliştirilmiştir.

🚀 Temel Özellikler
🔍 Gerçek Zamanlı Arama: Kullanıcı adına göre anlık filtreleme yapan gelişmiş arama çubuğu.
❤️ Etkileşimli Beğeni Sistemi: State yönetimi ile her gönderiye özel beğeni artırma ve görsel geri bildirim.
🧩 Modüler Yapı: App.js üzerinden yönetilen, iç içe geçmiş (nested) bileşen mimarisi.
📊 Dinamik Veri Yönetimi: Merkezi bir JSON dosyasından beslenen esnek içerik yapısı.
🛠️ Teknik Stack
React.js (Hooks: useState, useEffect)
FontAwesome (SVG İkon Yönetimi)
CSS3 (Flexbox & Grid Layout)
JavaScript (ES6+ Filtreleme ve Map metodları)
📁 Klasör Yapısı
Proje, her bileşenin kendi klasöründe (JS + CSS) toplandığı düzenli bir yapıya sahiptir:

src/
 ├── components/
 │    ├── AramaCubugu/  # Arama ve Navigasyon
 │    ├── Gonderiler/   # Liste ve Gönderi Mantığı
 │    └── Yorumlar/     # Yorum Listeleme
 ├── App.js             # Ana State ve Filtreleme Mantığı
 └── sahteVeri.js       # Mock Veri Yapısı
