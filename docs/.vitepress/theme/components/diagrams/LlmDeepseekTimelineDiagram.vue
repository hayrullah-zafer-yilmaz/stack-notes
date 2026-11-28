<template>
  <DiagramFrame caption="DeepSeek'in büyük sürümleri. İlk sayı toplam, ikincisi token başına etkin parametre sayısıdır (B: milyar, T: trilyon). V3 ve R1 aynı 671B'lik mimariyi paylaşır; R1 farkını eğitim yönteminden alır. V4 Nisan 2026'da önizleme olarak yayımlandı.">
    <svg viewBox="0 0 720 160" role="img" aria-labelledby="lml8-title lml8-desc">
      <title id="lml8-title">DeepSeek model ailesinin zaman çizgisi</title>
      <desc id="lml8-desc">Soldan sağa beş kutu. DeepSeek-V2, Mayıs 2024: 236 milyar toplam, 21 milyar etkin parametre, MLA ve DeepSeekMoE, 128K bağlam. DeepSeek-V3, Aralık 2024: 671 milyar toplam, 37 milyar etkin, sapma ile yük dengeleme, MTP ve FP8. DeepSeek-R1, Ocak 2025: V3-Base üzerine pekiştirmeli öğrenme. DeepSeek-V3.2, Aralık 2025: V3 mimarisine seyrek dikkat DSA eklenmiş. DeepSeek-V4, Nisan 2026: Pro 1,6 trilyon toplam ve 49 milyar etkin, Flash 284 milyar toplam ve 13 milyar etkin, 1M bağlam.</desc>
      <defs>
        <marker id="lml8-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="20" width="120" height="122" rx="6" />
      <text class="t-sm t-b" x="80" y="40">DeepSeek-V2</text>
      <text class="t-xs t-muted" x="80" y="58">Mayıs 2024</text>
      <text class="t-xs" x="80" y="82">236B / 21B etkin</text>
      <text class="t-xs" x="80" y="100">MLA, DeepSeekMoE</text>
      <text class="t-xs" x="80" y="118">128K bağlam</text>
      <path class="l" d="M140 81 H156" marker-end="url(#lml8-ah)" />

      <rect class="n-accent" x="160" y="20" width="120" height="122" rx="6" />
      <text class="t-sm t-b t-on-accent" x="220" y="40">DeepSeek-V3</text>
      <text class="t-xs t-on-accent" x="220" y="58">Aralık 2024</text>
      <text class="t-xs t-on-accent" x="220" y="82">671B / 37B etkin</text>
      <text class="t-xs t-on-accent" x="220" y="100">sapma ile denge</text>
      <text class="t-xs t-on-accent" x="220" y="118">MTP, FP8</text>
      <path class="l" d="M280 81 H296" marker-end="url(#lml8-ah)" />

      <rect class="n" x="300" y="20" width="120" height="122" rx="6" />
      <text class="t-sm t-b" x="360" y="40">DeepSeek-R1</text>
      <text class="t-xs t-muted" x="360" y="58">Ocak 2025</text>
      <text class="t-xs" x="360" y="82">V3-Base üzerine</text>
      <text class="t-xs" x="360" y="100">pekiştirmeli</text>
      <text class="t-xs" x="360" y="118">öğrenme (RL)</text>
      <path class="l" d="M420 81 H436" marker-end="url(#lml8-ah)" />

      <rect class="n" x="440" y="20" width="120" height="122" rx="6" />
      <text class="t-sm t-b" x="500" y="40">DeepSeek-V3.2</text>
      <text class="t-xs t-muted" x="500" y="58">Aralık 2025</text>
      <text class="t-xs" x="500" y="82">V3 mimarisi</text>
      <text class="t-xs" x="500" y="100">+ seyrek dikkat</text>
      <text class="t-xs" x="500" y="118">(DSA)</text>
      <path class="l" d="M560 81 H576" marker-end="url(#lml8-ah)" />

      <rect class="n-info" x="580" y="20" width="120" height="122" rx="6" />
      <text class="t-sm t-b t-on-info" x="640" y="40">DeepSeek-V4</text>
      <text class="t-xs t-on-info" x="640" y="58">Nisan 2026</text>
      <text class="t-xs t-on-info" x="640" y="82">Pro: 1,6T / 49B</text>
      <text class="t-xs t-on-info" x="640" y="100">Flash: 284B/13B</text>
      <text class="t-xs t-on-info" x="640" y="118">1M bağlam</text>

    </svg>
  </DiagramFrame>
</template>
