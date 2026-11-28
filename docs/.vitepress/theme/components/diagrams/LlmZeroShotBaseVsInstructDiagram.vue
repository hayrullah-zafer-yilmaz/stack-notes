<template>
  <DiagramFrame caption="Aynı örneksiz prompt'a iki tür modelin verebileceği temsili cevaplar. Taban model metni sürdürür: talimatı bir alıştırma kağıdının ilk satırı sanıp benzer satırlar ekleyebilir. Talimatla ayarlanmış model ise talimatı yapılacak bir iş olarak okur. Örneksiz öğrenmenin bugün bu kadar iyi çalışmasının büyük nedeni talimat ayarıdır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="lme6-title lme6-desc">
      <title id="lme6-title">Örneksiz prompt: taban model ile talimatla ayarlanmış model</title>
      <desc id="lme6-desc">Üstte bir prompt kutusu: "Tarihi ISO 8601'e çevir: 3 Mart 2025". İki ok aşağı iner. Soldaki taban model kutusunda model aynı kalıpta yeni alıştırma satırları üretir. Sağdaki talimatla ayarlanmış model kutusunda model yalnızca 2025-03-03 yazar.</desc>
      <defs>
        <marker id="lme6-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="160" y="20" width="400" height="56" rx="6" />
      <text class="t-sm t-b" x="360" y="38">Örneksiz prompt</text>
      <text class="t-sm t-mono" x="360" y="60">Tarihi ISO 8601'e çevir: 3 Mart 2025</text>

      <path class="l" d="M300 76 V96 H185 V118" marker-end="url(#lme6-ah)" />
      <path class="l" d="M420 76 V96 H535 V118" marker-end="url(#lme6-ah)" />

      <rect class="n-warn" x="20" y="122" width="330" height="158" rx="6" />
      <text class="t-b t-on-warn" x="185" y="144">Taban model</text>
      <text class="t-xs t-on-warn" x="185" y="164">yalnızca metni sürdürmeyi öğrenmiş</text>
      <text class="t-xs t-mono t-start t-on-warn" x="36" y="196">Tarihi ISO 8601'e çevir: 5 Nisan 2024</text>
      <text class="t-xs t-mono t-start t-on-warn" x="36" y="216">Tarihi ISO 8601'e çevir: 12 Ekim 2023</text>
      <text class="t-xs t-mono t-start t-on-warn" x="36" y="236">Tarihi ISO 8601'e çevir: 1 Ocak 2022</text>
      <text class="t-xs t-mono t-start t-on-warn" x="36" y="256">...</text>

      <rect class="n-tip" x="370" y="122" width="330" height="158" rx="6" />
      <text class="t-b t-on-tip" x="535" y="144">Talimatla ayarlanmış model</text>
      <text class="t-xs t-on-tip" x="535" y="164">talimatı yerine getirmeyi öğrenmiş</text>
      <text class="t-lg t-mono t-on-tip" x="535" y="214">2025-03-03</text>
    </svg>
  </DiagramFrame>
</template>
