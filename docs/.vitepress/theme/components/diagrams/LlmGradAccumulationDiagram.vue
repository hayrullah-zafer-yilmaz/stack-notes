<template>
  <DiagramFrame caption="Gradyan biriktirme: 8 örneklik batch, 2 örneklik dört mikro batch'e bölünür. Her mikro batch için ileri ve geri geçiş yapılır, gradyanı dörde bölünüp toplama eklenir. Dört mikro batch bitince optimize edici tek bir adım atar. Sayılar sayfadaki Python örneğinden alınmıştır.">
    <svg viewBox="0 0 720 325" role="img" aria-labelledby="lmp5-title lmp5-desc">
      <title id="lmp5-title">Dört mikro batch'in gradyanlarını biriktirip tek adım atmak</title>
      <desc id="lmp5-desc">Solda alt alta dört mikro batch kutusu, her biri iki örnek içerir. Her birinden bir ok gradyan kutusuna gider: g1 eşittir -5, g2 eşittir -25, g3 eşittir -61, g4 eşittir -113. Dört gradyan oku ortadaki biriken gradyan kutusunda birleşir: dört gradyanın toplamının dörde bölümü, -51. Oradan bir ok tek adım kutusuna gider. Altta, sonucun 8 örneklik büyük batch ile aynı olduğunu söyleyen bir not vardır.</desc>
      <defs>
        <marker id="lmp5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lmp5-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-muted" x="95" y="18">Mikro batch</text>
      <text class="t-sm t-b t-muted" x="285" y="18">İleri + geri geçiş</text>
      <text class="t-sm t-b t-muted" x="475" y="18">Biriktir</text>
      <text class="t-sm t-b t-muted" x="645" y="18">Güncelle</text>

      <rect class="n" x="20" y="36" width="150" height="40" rx="6" />
      <text class="t-sm t-b" x="95" y="49">Mikro batch 1</text>
      <text class="t-xs t-muted" x="95" y="65">örnek 1–2</text>
      <rect class="n" x="20" y="88" width="150" height="40" rx="6" />
      <text class="t-sm t-b" x="95" y="101">Mikro batch 2</text>
      <text class="t-xs t-muted" x="95" y="117">örnek 3–4</text>
      <rect class="n" x="20" y="140" width="150" height="40" rx="6" />
      <text class="t-sm t-b" x="95" y="153">Mikro batch 3</text>
      <text class="t-xs t-muted" x="95" y="169">örnek 5–6</text>
      <rect class="n" x="20" y="192" width="150" height="40" rx="6" />
      <text class="t-sm t-b" x="95" y="205">Mikro batch 4</text>
      <text class="t-xs t-muted" x="95" y="221">örnek 7–8</text>

      <path class="l" d="M170 56 H226" marker-end="url(#lmp5-ah)" />
      <path class="l" d="M170 108 H226" marker-end="url(#lmp5-ah)" />
      <path class="l" d="M170 160 H226" marker-end="url(#lmp5-ah)" />
      <path class="l" d="M170 212 H226" marker-end="url(#lmp5-ah)" />

      <rect class="n-strong" x="230" y="36" width="110" height="40" rx="6" />
      <text class="t-sm t-mono" x="285" y="56">g1 = -5</text>
      <rect class="n-strong" x="230" y="88" width="110" height="40" rx="6" />
      <text class="t-sm t-mono" x="285" y="108">g2 = -25</text>
      <rect class="n-strong" x="230" y="140" width="110" height="40" rx="6" />
      <text class="t-sm t-mono" x="285" y="160">g3 = -61</text>
      <rect class="n-strong" x="230" y="192" width="110" height="40" rx="6" />
      <text class="t-sm t-mono" x="285" y="212">g4 = -113</text>

      <path class="l" d="M340 56 H381" marker-end="url(#lmp5-ah)" />
      <path class="l" d="M340 108 H381" marker-end="url(#lmp5-ah)" />
      <path class="l" d="M340 160 H381" marker-end="url(#lmp5-ah)" />
      <path class="l" d="M340 212 H381" marker-end="url(#lmp5-ah)" />

      <rect class="n-info" x="385" y="36" width="180" height="196" rx="6" />
      <text class="t-b t-on-info" x="475" y="100">Biriken gradyan</text>
      <text class="t-xs t-mono t-on-info" x="475" y="126">(g1 + g2 + g3 + g4) / 4</text>
      <text class="t-lg t-on-info" x="475" y="154">= -51</text>
      <text class="t-xs t-on-info" x="475" y="180">her mikro batch'ten</text>
      <text class="t-xs t-on-info" x="475" y="196">sonra bir parça eklenir</text>

      <path class="l-accent" d="M565 134 H586" marker-end="url(#lmp5-ah-accent)" />

      <rect class="n-accent" x="590" y="99" width="110" height="70" rx="6" />
      <text class="t-b t-on-accent" x="645" y="117">Tek adım</text>
      <text class="t-xs t-on-accent" x="645" y="137">ağırlıklar</text>
      <text class="t-xs t-on-accent" x="645" y="153">güncellenir</text>

      <rect class="n-ghost" x="20" y="256" width="680" height="54" rx="6" />
      <text class="t-xs" x="360" y="274">Sonuç, 8 örneklik tek bir büyük batch'in gradyanıyla aynıdır: -51.</text>
      <text class="t-xs t-muted" x="360" y="292">Fark: bellekte aynı anda yalnızca 2 örneğin ara sonuçları durur; geçişler art arda yapılır.</text>
    </svg>
  </DiagramFrame>
</template>
