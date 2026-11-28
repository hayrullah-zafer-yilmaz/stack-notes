<template>
  <DiagramFrame caption="AB Yapay Zeka Yasası'nın (Tüzük (AB) 2024/1689) risk basamakları. Risk arttıkça kurallar sıkılaşır: en üstteki uygulamalar yasaktır, yüksek riskli sistemler ağır yükümlülüklere uyar, bazı sistemler yalnızca kullanıcıyı bilgilendirmek zorundadır, geri kalanlar için ek kural yoktur. Genel amaçlı modeller ayrı bir kurallar grubuna tabidir.">
    <svg viewBox="0 0 720 350" role="img" aria-labelledby="yzi10-title yzi10-desc">
      <title id="yzi10-title">AB Yapay Zeka Yasası risk piramidi</title>
      <desc id="yzi10-desc">Dört katlı piramit. Tepede yasak uygulamalar, altında yüksek risk, onun altında şeffaflık yükümlülüğü, tabanda minimal risk. Her katın sağında örnekler yazar. Piramidin altında genel amaçlı yapay zeka modelleri için ayrı bir kutu vardır.</desc>

      <polygon class="n-danger" points="210,20 310,20 355,80 165,80" />
      <text class="t-b t-on-danger" x="260" y="50">Yasak</text>

      <polygon class="n-warn" points="165,84 355,84 400,140 120,140" />
      <text class="t-b t-on-warn" x="260" y="112">Yüksek risk</text>

      <polygon class="n-info" points="120,144 400,144 445,200 75,200" />
      <text class="t-b t-on-info" x="260" y="172">Şeffaflık yükümlülüğü</text>

      <polygon class="n-tip" points="75,204 445,204 490,260 30,260" />
      <text class="t-b t-on-tip" x="260" y="232">Minimal risk</text>

      <path class="l l-thin l-dash" d="M340 50 H506" />
      <path class="l l-thin l-dash" d="M385 112 H506" />
      <path class="l l-thin l-dash" d="M430 172 H506" />
      <path class="l l-thin l-dash" d="M475 232 H506" />

      <text class="t-sm t-b t-start" x="514" y="42">Kabul edilemez risk</text>
      <text class="t-xs t-muted t-start" x="514" y="60">ör. sosyal puanlama</text>

      <text class="t-sm t-b t-start" x="514" y="104">Sıkı yükümlülükler</text>
      <text class="t-xs t-muted t-start" x="514" y="122">ör. işe alım, kredi, eğitim</text>

      <text class="t-sm t-b t-start" x="514" y="164">Bilgilendirme</text>
      <text class="t-xs t-muted t-start" x="514" y="182">ör. sohbet botu, deepfake</text>

      <text class="t-sm t-b t-start" x="514" y="224">Ek kural yok</text>
      <text class="t-xs t-muted t-start" x="514" y="242">ör. spam filtresi, oyunlar</text>

      <rect class="n-accent" x="30" y="282" width="670" height="54" rx="6" />
      <text class="t-sm t-b t-on-accent" x="365" y="300">Ayrı kategori: genel amaçlı yapay zeka (GPAI) modelleri</text>
      <text class="t-xs t-on-accent" x="365" y="320">belgeleme ve telif politikası; çok büyük modellere (eğitimde 10²⁵ FLOP üstü) ek sistemik risk kuralları</text>
    </svg>
  </DiagramFrame>
</template>
