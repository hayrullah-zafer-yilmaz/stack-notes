<template>
  <DiagramFrame caption="16.000 token'lık varsayımsal bir pencerenin paylaşımı, ölçekli. Sistem prompt'u, sohbet geçmişi, soru ve cevap için ayrılan pay çıkarıldıktan sonra bağlama 10.700 token kalır. Her parça 500 token olup komşularıyla üç katına genişletilince parça başına 1.500 token gerekir ve bütçeye en fazla 7 parça sığar.">
    <svg viewBox="0 0 720 200" role="img" aria-labelledby="r02d-title r02d-desc">
      <title id="r02d-title">Bağlam penceresinde bağlam bütçesi</title>
      <desc id="r02d-desc">Soldan sağa ölçekli bir şerit: sistem prompt'u 1.200, sohbet geçmişi 2.500, bağlam bütçesi 10.700, soru 100 ve cevap payı 1.500 token. Bağlam bütçesinin içinde p1'den p7'ye yedi eşit parça kutusu vardır ve sonunda küçük bir boşluk kalır.</desc>

      <text class="t-sm t-b" x="404" y="44">bağlam bütçesi: 10.700 token</text>
      <path class="l l-thin" d="M634 52 V68" />
      <text class="t-xs t-warn" x="640" y="44">soru: 100</text>

      <rect class="n-accent" x="20" y="70" width="51" height="50" rx="3" />
      <rect class="n" x="71" y="70" width="106" height="50" rx="3" />
      <rect class="n-plain" x="177" y="70" width="455" height="50" rx="3" />
      <rect class="n-warn" x="632" y="70" width="4" height="50" />
      <rect class="n-tip" x="636" y="70" width="64" height="50" rx="3" />

      <rect class="n-info" x="180" y="78" width="61" height="34" rx="3" />
      <text class="t-xs t-on-info" x="210" y="95">p1</text>
      <rect class="n-info" x="244" y="78" width="61" height="34" rx="3" />
      <text class="t-xs t-on-info" x="274" y="95">p2</text>
      <rect class="n-info" x="308" y="78" width="61" height="34" rx="3" />
      <text class="t-xs t-on-info" x="338" y="95">p3</text>
      <rect class="n-info" x="372" y="78" width="61" height="34" rx="3" />
      <text class="t-xs t-on-info" x="402" y="95">p4</text>
      <rect class="n-info" x="436" y="78" width="61" height="34" rx="3" />
      <text class="t-xs t-on-info" x="466" y="95">p5</text>
      <rect class="n-info" x="500" y="78" width="61" height="34" rx="3" />
      <text class="t-xs t-on-info" x="530" y="95">p6</text>
      <rect class="n-info" x="564" y="78" width="61" height="34" rx="3" />
      <text class="t-xs t-on-info" x="594" y="95">p7</text>

      <text class="t-xs" x="45" y="138">sistem</text>
      <text class="t-xs t-muted" x="45" y="154">1.200</text>
      <text class="t-xs" x="124" y="138">geçmiş</text>
      <text class="t-xs t-muted" x="124" y="154">2.500</text>
      <text class="t-xs" x="404" y="138">7 parça × 1.500 token = 10.500</text>
      <text class="t-xs t-muted" x="404" y="154">200 token boş kalır</text>
      <text class="t-xs" x="668" y="138">cevap payı</text>
      <text class="t-xs t-muted" x="668" y="154">1.500</text>

      <text class="t-xs t-muted" x="360" y="186">500 token'lık parça, komşularıyla 3 katına genişletilince 1.500 token tutar</text>
    </svg>
  </DiagramFrame>
</template>
