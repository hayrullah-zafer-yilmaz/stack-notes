<template>
  <DiagramFrame caption="Güçlü bir örneksiz prompt'un yedi parçası. Örnek olmadığı için modelin bilmesi gereken her şey bu parçalarda yazılıdır: ne yapılacağı, hangi cevapların geçerli olduğu, sınırda kalan durumlarda nasıl karar verileceği, emin olunmadığında ne yazılacağı, cevabın biçimi, işlenecek girdi ve cevabın nereye yazılacağı. Sağdaki sütun, her parça eksik kaldığında görülen tipik hatayı gösterir.">
    <svg viewBox="0 0 720 340" role="img" aria-labelledby="pec7-title pec7-desc">
      <title id="pec7-title">Örneksiz prompt'un parçaları ve eksikliklerinin belirtileri</title>
      <desc id="pec7-desc">Solda alt alta yedi kutu: görev, geçerli cevaplar ve tanımları, karar kuralı, belirsizlik çıkışı, cevap biçimi, ayraçlı girdi, cevap yeri. Her kutunun sağında, o parça eksik olduğunda görülen hata yazılı: model başka bir iş yapar, kendi etiketini uydurur, sınırda tutarsız kalır, tahmin uydurur, açıklama ekler, girdiyi talimat sanar, cevaba bir giriş cümlesiyle başlar.</desc>

      <text class="t-sm t-b" x="170" y="18">Parça</text>
      <text class="t-sm t-b" x="520" y="18">Eksikse görülen hata</text>

      <rect class="n-accent" x="30" y="30" width="280" height="34" rx="6" />
      <text class="t-sm t-on-accent" x="170" y="47">1. Görev: tek kategoriye ayır</text>
      <text class="t-xs t-warn" x="520" y="47">model başka bir iş yapar (özetler, cevaplar)</text>

      <rect class="n-accent" x="30" y="74" width="280" height="34" rx="6" />
      <text class="t-sm t-on-accent" x="170" y="91">2. Geçerli cevaplar ve tanımları</text>
      <text class="t-xs t-warn" x="520" y="91">kendi etiketini uydurur ("Lojistik")</text>

      <rect class="n-accent" x="30" y="118" width="280" height="34" rx="6" />
      <text class="t-sm t-on-accent" x="170" y="135">3. Karar kuralı: asıl sorunu seç</text>
      <text class="t-xs t-warn" x="520" y="135">sınırdaki taleplerde tutarsız kalır</text>

      <rect class="n-accent" x="30" y="162" width="280" height="34" rx="6" />
      <text class="t-sm t-on-accent" x="170" y="179">4. Belirsizlik çıkışı: "Diğer"</text>
      <text class="t-xs t-warn" x="520" y="179">emin olmadığı yerde de tahmin uydurur</text>

      <rect class="n-accent" x="30" y="206" width="280" height="34" rx="6" />
      <text class="t-sm t-on-accent" x="170" y="223">5. Biçim: yalnızca kategori adı</text>
      <text class="t-xs t-warn" x="520" y="223">açıklama ekler, kod cevabı okuyamaz</text>

      <rect class="n-info" x="30" y="250" width="280" height="34" rx="6" />
      <text class="t-sm t-on-info" x="170" y="267">6. Ayraçlı girdi</text>
      <text class="t-xs t-warn" x="520" y="267">girdideki cümleleri talimat sanabilir</text>

      <rect class="n-info" x="30" y="294" width="280" height="34" rx="6" />
      <text class="t-sm t-on-info" x="170" y="311">7. Cevap yeri: "Kategori:"</text>
      <text class="t-xs t-warn" x="520" y="311">cevaba bir giriş cümlesiyle başlar</text>

      <path class="l-thin l-dash" d="M310 47 H340" />
      <path class="l-thin l-dash" d="M310 91 H340" />
      <path class="l-thin l-dash" d="M310 135 H340" />
      <path class="l-thin l-dash" d="M310 179 H340" />
      <path class="l-thin l-dash" d="M310 223 H340" />
      <path class="l-thin l-dash" d="M310 267 H340" />
      <path class="l-thin l-dash" d="M310 311 H340" />
    </svg>
  </DiagramFrame>
</template>
