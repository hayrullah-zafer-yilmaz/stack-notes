<template>
  <DiagramFrame caption="Ne zaman ve nereden getirmeli? Önce getirmenin gerekip gerekmediğine karar verilir: genel ve sık geçen bir bilgi modelin kendi bilgisiyle cevaplanabilir. Getirme gerekiyorsa bilginin türüne göre kaynak seçilir. Bu karar kurallarla, küçük bir sınıflandırıcıyla ya da modelin kendisiyle verilebilir.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="r01m-title r01m-desc">
      <title id="r01m-title">Uyarlanabilir getirme ve kaynak seçimi</title>
      <desc id="r01m-desc">Soru kutusundan getirme gerekli mi karar baklavasına ok gider. Hayır dalı aşağıdaki model kendi bilgisiyle kutusuna gider. Evet dalı hangi kaynak karar baklavasına gider; buradan üç kutuya ok çıkar: kuruma özel bilgi için belge indeksi, güncel ve herkese açık bilgi için web araması, canlı ya da kişiye özel veri için API.</desc>
      <defs>
        <marker id="r01m-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="10" y="85" width="80" height="50" rx="8" />
      <text class="t-sm t-b" x="50" y="110">Soru</text>
      <path class="l" d="M90 110 H116" marker-end="url(#r01m-ah)" />

      <polygon class="n-warn" points="190,70 270,110 190,150 110,110" />
      <text class="t-xs t-b t-on-warn" x="190" y="103">Getirme</text>
      <text class="t-xs t-b t-on-warn" x="190" y="119">gerekli mi?</text>

      <path class="l" d="M190 150 V186" marker-end="url(#r01m-ah)" />
      <text class="t-xs t-b t-muted t-start" x="198" y="170">hayır</text>
      <rect class="n-plain" x="110" y="190" width="160" height="46" rx="8" />
      <text class="t-sm" x="190" y="206">Model kendi</text>
      <text class="t-sm" x="190" y="222">bilgisiyle cevaplar</text>

      <path class="l" d="M270 110 H316" marker-end="url(#r01m-ah)" />
      <text class="t-xs t-b t-tip" x="293" y="98">evet</text>

      <polygon class="n-warn" points="390,70 470,110 390,150 310,110" />
      <text class="t-xs t-b t-on-warn" x="390" y="103">Hangi</text>
      <text class="t-xs t-b t-on-warn" x="390" y="119">kaynak?</text>

      <path class="l" d="M470 110 H486 V45 H506" marker-end="url(#r01m-ah)" />
      <path class="l" d="M470 110 H506" marker-end="url(#r01m-ah)" />
      <path class="l" d="M486 110 V175 H506" marker-end="url(#r01m-ah)" />

      <rect class="n-info" x="510" y="22" width="200" height="46" rx="8" />
      <text class="t-sm t-b t-on-info" x="610" y="39">Belge indeksi</text>
      <text class="t-xs t-on-info" x="610" y="56">kuruma özel, yavaş değişen</text>

      <rect class="n-info" x="510" y="87" width="200" height="46" rx="8" />
      <text class="t-sm t-b t-on-info" x="610" y="104">Web araması</text>
      <text class="t-xs t-on-info" x="610" y="121">herkese açık, güncel</text>

      <rect class="n-info" x="510" y="152" width="200" height="46" rx="8" />
      <text class="t-sm t-b t-on-info" x="610" y="169">API ya da veritabanı</text>
      <text class="t-xs t-on-info" x="610" y="186">canlı ya da kişiye özel</text>
    </svg>
  </DiagramFrame>
</template>
