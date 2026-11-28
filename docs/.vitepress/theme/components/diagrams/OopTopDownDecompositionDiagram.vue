<template>
  <DiagramFrame caption="Yukarıdan aşağı ayrıştırma. En üstte programın bütün işi durur; her katmanda iş, daha küçük ve daha somut alt işlere bölünür. Her alt iş bir prosedür olur. En alttaki adımlar artık birkaç satır kodla yazılabilecek kadar küçüktür.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="opa5-title opa5-desc">
      <title id="opa5-title">Not raporu programının yukarıdan aşağı ayrıştırılması</title>
      <desc id="opa5-desc">En üstte sınıfın not raporunu yazdır işi ve RaporuYazdir prosedürü var. Bu iş üç alt işe bölünür: harf notunu bul (HarfNotu), ortalamayı hesapla (Ortalama) ve geçenleri say (GecenSayisi). En altta daha küçük adımlar var: puanı 85, 70 ve 50 ile karşılaştır; puanları topla; adede böl; her puanı eşikle sına.</desc>
      <defs>
        <marker id="opa5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="200" y="16" width="320" height="58" rx="6" />
      <text class="t-b t-on-accent" x="360" y="36">Sınıfın not raporunu yazdır</text>
      <text class="t-xs t-mono t-on-accent" x="360" y="58">RaporuYazdir</text>

      <path class="l" d="M360 74 V98 H120 V124" marker-end="url(#opa5-ah)" />
      <path class="l" d="M360 74 V124" marker-end="url(#opa5-ah)" />
      <path class="l" d="M360 74 V98 H600 V124" marker-end="url(#opa5-ah)" />

      <rect class="n-info" x="20" y="128" width="200" height="58" rx="6" />
      <text class="t-sm t-b t-on-info" x="120" y="148">Harf notunu bul</text>
      <text class="t-xs t-mono t-on-info" x="120" y="170">HarfNotu</text>

      <rect class="n-info" x="260" y="128" width="200" height="58" rx="6" />
      <text class="t-sm t-b t-on-info" x="360" y="148">Ortalamayı hesapla</text>
      <text class="t-xs t-mono t-on-info" x="360" y="170">Ortalama</text>

      <rect class="n-info" x="500" y="128" width="200" height="58" rx="6" />
      <text class="t-sm t-b t-on-info" x="600" y="148">Geçenleri say</text>
      <text class="t-xs t-mono t-on-info" x="600" y="170">GecenSayisi</text>

      <path class="l" d="M120 186 V224" marker-end="url(#opa5-ah)" />
      <path class="l" d="M360 186 V204 H307 V224" marker-end="url(#opa5-ah)" />
      <path class="l" d="M360 186 V204 H413 V224" marker-end="url(#opa5-ah)" />
      <path class="l" d="M600 186 V224" marker-end="url(#opa5-ah)" />

      <rect class="n" x="20" y="228" width="200" height="44" rx="6" />
      <text class="t-xs" x="120" y="250">puanı 85, 70 ve 50 ile karşılaştır</text>

      <rect class="n" x="260" y="228" width="94" height="44" rx="6" />
      <text class="t-xs" x="307" y="250">puanları topla</text>

      <rect class="n" x="366" y="228" width="94" height="44" rx="6" />
      <text class="t-xs" x="413" y="250">adede böl</text>

      <rect class="n" x="500" y="228" width="200" height="44" rx="6" />
      <text class="t-xs" x="600" y="250">her puanı eşikle sına</text>

      <text class="t-xs t-muted" x="360" y="300">yukarıda ne yapılacağı, aşağıda nasıl yapılacağı; her kutu bir prosedür ya da onun bir adımı</text>
    </svg>
  </DiagramFrame>
</template>
