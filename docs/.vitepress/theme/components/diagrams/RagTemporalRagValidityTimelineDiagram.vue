<template>
  <DiagramFrame caption="Bir politikanın üç sürümü ve geçerlilik aralıkları. Her sürüm başlangıç tarihinde yürürlüğe girer ve bir sonrakinin başladığı gün biter; aralık başlangıcı içerir, bitişi içermez. Soru tarihinden çizilen dikey çizgi hangi sürümü keserse, o tarihte geçerli olan sürüm odur. 15 Mart 2025'te sorulan soru v1'e, 4 Aralık 2026'da sorulan soru v3'e düşer; anlamca neredeyse aynı olan üç parçayı ayıran şey yalnızca tarihleridir.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="r12a-title r12a-desc">
      <title id="r12a-title">Geçerlilik aralıkları ve soru tarihi</title>
      <desc id="r12a-desc">Yatay bir zaman ekseni 2024 başından 2027 başına uzanır. Üç sürüm çubuğu üst üste durur: v1 2024 Ocak ile 2025 Temmuz arası, v2 2025 Temmuz ile 2026 Eylül arası, v3 2026 Eylül'den başlayıp devam eder. İki kesikli dikey çizgi soru tarihlerini gösterir: 15 Mart 2025 çizgisi v1'i, 4 Aralık 2026 çizgisi v3'ü keser.</desc>
      <defs>
        <marker id="r12a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="60" y="64" width="310" height="30" rx="6" />
      <text class="t-xs" x="215" y="79">v1: haftada 1 gün</text>

      <rect class="n-info" x="370" y="104" width="241" height="30" rx="6" />
      <text class="t-xs t-on-info" x="490" y="119">v2: haftada 2 gün</text>

      <rect class="n-accent" x="611" y="144" width="74" height="30" rx="6" />
      <text class="t-xs t-on-accent" x="648" y="159">v3: 3 gün</text>
      <path class="l l-dash" d="M685 159 H706" marker-end="url(#r12a-ah)" />

      <path class="l-warn l-dash" d="M310 40 V196" />
      <text class="t-xs t-b t-warn" x="310" y="28">soru: 15.03.2025</text>
      <circle class="dot-accent" cx="310" cy="79" r="4" />

      <path class="l-warn l-dash" d="M664 40 V196" />
      <text class="t-xs t-b t-warn t-end" x="704" y="28">soru: 04.12.2026</text>
      <circle class="dot-accent" cx="664" cy="159" r="4" />

      <path class="l-axis" d="M60 200 H690" />
      <path class="l l-thin" d="M60 196 V204 M267 196 V204 M473 196 V204 M680 196 V204" />
      <text class="t-xs t-muted" x="60" y="216">2024</text>
      <text class="t-xs t-muted" x="267" y="216">2025</text>
      <text class="t-xs t-muted" x="473" y="216">2026</text>
      <text class="t-xs t-muted" x="680" y="216">2027</text>

      <text class="t-xs t-muted" x="360" y="244">aralık: [başlangıç, bitiş) — başlangıç dahil, bitiş hariç</text>
    </svg>
  </DiagramFrame>
</template>
