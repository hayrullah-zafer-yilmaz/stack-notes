<template>
  <DiagramFrame caption="Arama ve planlama grubunun haritası. Bilgisiz aramalar yalnızca problemin tanımını kullanır, bilgili aramalar bir sezgisel fonksiyonla hedefe yönelir. Sağdaki konular aynı arama fikrini durum uzayının biçimsel tanımına, kısıtlara, planlara ve kararlara taşır.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="yzd14-title yzd14-desc">
      <title id="yzd14-title">Arama algoritmaları ailesi</title>
      <desc id="yzd14-desc">Kökte arama algoritmaları (3.22). Altında üç dal: bilgisiz arama (3.23 genişlik öncelikli, 3.24 derinlik öncelikli, maliyet öncelikli, yinelemeli derinleştirme), bilgili arama (3.25 A* araması, 3.26 sezgisel arama, açgözlü en iyi öncelikli, tepe tırmanma) ve ilgili konular (3.30 durum uzayı araması, 3.27 kısıt sağlama, 3.28 planlama sistemleri, 3.29 karar verme).</desc>

      <path class="l" d="M360 56 V70 H124 V84" />
      <path class="l" d="M360 56 V84" />
      <path class="l" d="M360 70 H596 V84" />
      <path class="l" d="M124 128 V150" />
      <path class="l" d="M360 128 V150" />
      <path class="l" d="M596 128 V150" />

      <rect class="n-strong" x="235" y="12" width="250" height="44" rx="6" />
      <text class="t-b" x="360" y="27">Arama algoritmaları</text>
      <text class="t-xs t-muted" x="360" y="45">genel iskelet · 3.22</text>

      <rect class="n-info" x="22" y="84" width="204" height="44" rx="6" />
      <text class="t-b t-on-info" x="124" y="99">Bilgisiz arama</text>
      <text class="t-xs t-on-info" x="124" y="117">hedef hakkında bilgi yok</text>

      <rect class="n-accent" x="258" y="84" width="204" height="44" rx="6" />
      <text class="t-b t-on-accent" x="360" y="99">Bilgili arama</text>
      <text class="t-xs t-on-accent" x="360" y="117">sezgisel h(n) kullanır</text>

      <rect class="n-tip" x="494" y="84" width="204" height="44" rx="6" />
      <text class="t-b t-on-tip" x="596" y="99">İlgili konular</text>
      <text class="t-xs t-on-tip" x="596" y="117">aynı fikrin uzantıları</text>

      <rect class="n" x="24" y="150" width="200" height="32" rx="5" />
      <text class="t-sm" x="124" y="166">3.23 Genişlik öncelikli</text>
      <rect class="n" x="24" y="190" width="200" height="32" rx="5" />
      <text class="t-sm" x="124" y="206">3.24 Derinlik öncelikli</text>
      <rect class="n-plain" x="24" y="230" width="200" height="32" rx="5" />
      <text class="t-sm" x="124" y="246">Maliyet öncelikli (UCS)</text>
      <rect class="n-plain" x="24" y="270" width="200" height="32" rx="5" />
      <text class="t-sm" x="124" y="286">Yinelemeli derinleştirme</text>

      <rect class="n" x="260" y="150" width="200" height="32" rx="5" />
      <text class="t-sm" x="360" y="166">3.25 A* araması</text>
      <rect class="n" x="260" y="190" width="200" height="32" rx="5" />
      <text class="t-sm" x="360" y="206">3.26 Sezgisel arama</text>
      <rect class="n-plain" x="260" y="230" width="200" height="32" rx="5" />
      <text class="t-sm" x="360" y="246">Açgözlü en iyi öncelikli</text>
      <rect class="n-plain" x="260" y="270" width="200" height="32" rx="5" />
      <text class="t-sm" x="360" y="286">Tepe tırmanma</text>

      <rect class="n" x="496" y="150" width="200" height="32" rx="5" />
      <text class="t-sm" x="596" y="166">3.30 Durum uzayı araması</text>
      <rect class="n" x="496" y="190" width="200" height="32" rx="5" />
      <text class="t-sm" x="596" y="206">3.27 Kısıt sağlama</text>
      <rect class="n" x="496" y="230" width="200" height="32" rx="5" />
      <text class="t-sm" x="596" y="246">3.28 Planlama sistemleri</text>
      <rect class="n" x="496" y="270" width="200" height="32" rx="5" />
      <text class="t-sm" x="596" y="286">3.29 Karar verme</text>

      <path class="l l-thin" d="M124 182 V190 M124 222 V230 M124 262 V270" />
      <path class="l l-thin" d="M360 182 V190 M360 222 V230 M360 262 V270" />
      <path class="l l-thin" d="M596 182 V190 M596 222 V230 M596 262 V270" />
    </svg>
  </DiagramFrame>
</template>
