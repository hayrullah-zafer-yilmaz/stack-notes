<template>
  <DiagramFrame caption="Peirce'ün fasulye örneği (1878): aynı üç cümle, hangi ikisinin bilindiğine göre üç farklı çıkarım verir. Tümdengelim kural ve vakadan sonucu kesin olarak çıkarır. Tümevarım vaka ve sonuçtan genel kuralı, abdüksiyon kural ve sonuçtan vakayı olası olarak önerir.">
    <svg viewBox="0 0 720 316" role="img" aria-labelledby="yzd4-title yzd4-desc">
      <title id="yzd4-title">Tümdengelim, tümevarım ve abdüksiyon</title>
      <desc id="yzd4-desc">Üç sütun. Tümdengelim: kural (torbadakilerin hepsi beyaz) ve vaka (bu fasulyeler torbadan) bilinir, sonuç (bu fasulyeler beyaz) kesin olarak çıkar. Tümevarım: vaka ve sonuç bilinir, kural olası olarak çıkar. Abdüksiyon: kural ve sonuç bilinir, vaka en iyi açıklama olarak çıkar.</desc>
      <defs>
        <marker id="yzd4-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzd4-ah-info" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-info" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzd4-ah-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="12" y="12" width="224" height="48" rx="6" />
      <text class="t-b t-on-accent" x="124" y="30">Tümdengelim</text>
      <text class="t-xs t-on-accent" x="124" y="48">kural + vaka → sonuç</text>

      <rect class="n" x="22" y="76" width="204" height="44" rx="6" />
      <text class="t-xs t-muted" x="124" y="90">KURAL</text>
      <text class="t-sm" x="124" y="107">Torbadakilerin hepsi beyaz</text>
      <rect class="n" x="22" y="128" width="204" height="44" rx="6" />
      <text class="t-xs t-muted" x="124" y="142">VAKA</text>
      <text class="t-sm" x="124" y="159">Bu fasulyeler torbadan</text>

      <path class="l-accent" d="M124 172 V200" marker-end="url(#yzd4-ah-accent)" />
      <text class="t-xs t-muted t-start" x="134" y="186">o halde</text>

      <rect class="n-accent" x="22" y="204" width="204" height="44" rx="6" />
      <text class="t-xs t-on-accent" x="124" y="218">SONUÇ</text>
      <text class="t-sm t-on-accent" x="124" y="235">Bu fasulyeler beyaz</text>

      <text class="t-sm t-b t-accent" x="124" y="272">kesin</text>
      <text class="t-xs t-muted" x="124" y="294">kuraldan tek tek durumlara</text>

      <rect class="n-info" x="248" y="12" width="224" height="48" rx="6" />
      <text class="t-b t-on-info" x="360" y="30">Tümevarım</text>
      <text class="t-xs t-on-info" x="360" y="48">vaka + sonuç → kural</text>

      <rect class="n" x="258" y="76" width="204" height="44" rx="6" />
      <text class="t-xs t-muted" x="360" y="90">VAKA</text>
      <text class="t-sm" x="360" y="107">Bu fasulyeler torbadan</text>
      <rect class="n" x="258" y="128" width="204" height="44" rx="6" />
      <text class="t-xs t-muted" x="360" y="142">SONUÇ</text>
      <text class="t-sm" x="360" y="159">Bu fasulyeler beyaz</text>

      <path class="l-info" d="M360 172 V200" marker-end="url(#yzd4-ah-info)" />
      <text class="t-xs t-muted t-start" x="370" y="186">büyük olasılıkla</text>

      <rect class="n-info" x="258" y="204" width="204" height="44" rx="6" />
      <text class="t-xs t-on-info" x="360" y="218">KURAL</text>
      <text class="t-sm t-on-info" x="360" y="235">Torbadakilerin hepsi beyaz</text>

      <text class="t-sm t-b t-info" x="360" y="272">olası: genelleme</text>
      <text class="t-xs t-muted" x="360" y="294">örneklerden genel kurala</text>

      <rect class="n-tip" x="484" y="12" width="224" height="48" rx="6" />
      <text class="t-b t-on-tip" x="596" y="30">Abdüksiyon</text>
      <text class="t-xs t-on-tip" x="596" y="48">kural + sonuç → vaka</text>

      <rect class="n" x="494" y="76" width="204" height="44" rx="6" />
      <text class="t-xs t-muted" x="596" y="90">KURAL</text>
      <text class="t-sm" x="596" y="107">Torbadakilerin hepsi beyaz</text>
      <rect class="n" x="494" y="128" width="204" height="44" rx="6" />
      <text class="t-xs t-muted" x="596" y="142">SONUÇ</text>
      <text class="t-sm" x="596" y="159">Bu fasulyeler beyaz</text>

      <path class="l-tip" d="M596 172 V200" marker-end="url(#yzd4-ah-tip)" />
      <text class="t-xs t-muted t-start" x="606" y="186">en iyi açıklama</text>

      <rect class="n-tip" x="494" y="204" width="204" height="44" rx="6" />
      <text class="t-xs t-on-tip" x="596" y="218">VAKA</text>
      <text class="t-sm t-on-tip" x="596" y="235">Bu fasulyeler torbadan</text>

      <text class="t-sm t-b t-tip" x="596" y="272">olası: en iyi açıklama</text>
      <text class="t-xs t-muted" x="596" y="294">gözlemden onu açıklayan nedene</text>
    </svg>
  </DiagramFrame>
</template>
