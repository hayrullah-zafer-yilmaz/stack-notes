<template>
  <DiagramFrame caption="Prompt kısıtlarının türleri ve sertlikleri. Sol sütundakiler sert kısıtlardır: ihlal edilirse cevap kullanılamaz, bu yüzden her biri kodla denetlenmelidir. Sağ sütundakiler yumuşak kısıtlardır: ihlal cevabı kötüleştirir ama bozmaz ve çoğu zaman bir değerlendirme kümesiyle ya da bir insanla ölçülür. Aynı tür, uygulamaya göre iki sütundan birine düşebilir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="pec3-title pec3-desc">
      <title id="pec3-title">Sert ve yumuşak prompt kısıtları</title>
      <desc id="pec3-desc">İki sütun. Solda kırmızı kenarlı "Sert kısıtlar" sütununda dört kutu: SMS için en fazla 160 karakter, cevap yalnızca Türkçe, fiyat sözü ya da garanti yok, yalnızca verilen belgeye dayan. Sağda mavi "Yumuşak kısıtlar" sütununda dört kutu: yaklaşık 3 ile 5 cümle, samimi ama saygılı üslup, teknik terim az, mümkünse örnek ver. Altta iki sütunu bağlayan bir not: sert olan kodla denetlenir, yumuşak olan ölçülür.</desc>

      <text class="t-b t-danger" x="185" y="30">Sert kısıtlar</text>
      <text class="t-xs t-muted" x="185" y="50">ihlal edilirse cevap kullanılamaz</text>
      <rect class="n-danger" x="40" y="66" width="290" height="40" rx="6" />
      <text class="t-sm t-on-danger" x="185" y="86">Uzunluk: en fazla 160 karakter (SMS)</text>
      <rect class="n-danger" x="40" y="116" width="290" height="40" rx="6" />
      <text class="t-sm t-on-danger" x="185" y="136">Dil: cevap yalnızca Türkçe</text>
      <rect class="n-danger" x="40" y="166" width="290" height="40" rx="6" />
      <text class="t-sm t-on-danger" x="185" y="186">Yasak: fiyat sözü ya da garanti yok</text>
      <rect class="n-danger" x="40" y="216" width="290" height="40" rx="6" />
      <text class="t-sm t-on-danger" x="185" y="236">Kapsam: yalnızca verilen belge</text>

      <text class="t-b t-info" x="535" y="30">Yumuşak kısıtlar</text>
      <text class="t-xs t-muted" x="535" y="50">ihlal cevabı kötüleştirir, bozmaz</text>
      <rect class="n-info" x="390" y="66" width="290" height="40" rx="6" />
      <text class="t-sm t-on-info" x="535" y="86">Uzunluk: yaklaşık 3 ile 5 cümle</text>
      <rect class="n-info" x="390" y="116" width="290" height="40" rx="6" />
      <text class="t-sm t-on-info" x="535" y="136">Üslup: samimi ama saygılı, "siz"</text>
      <rect class="n-info" x="390" y="166" width="290" height="40" rx="6" />
      <text class="t-sm t-on-info" x="535" y="186">Okur: teknik terim az olsun</text>
      <rect class="n-info" x="390" y="216" width="290" height="40" rx="6" />
      <text class="t-sm t-on-info" x="535" y="236">İçerik: mümkünse bir örnek ver</text>

      <text class="t-xs t-muted" x="185" y="282">kodla denetle, ihlalde yeniden üret</text>
      <text class="t-xs t-muted" x="535" y="282">değerlendirme kümesiyle ölç</text>
    </svg>
  </DiagramFrame>
</template>
