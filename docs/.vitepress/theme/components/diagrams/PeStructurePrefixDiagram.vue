<template>
  <DiagramFrame caption="Aynı prompt'un iki sıralaması ve iki ardışık istek. Sabit kısım öndeyse iki isteğin başı karakteri karakterine aynıdır ve sağlayıcının önbelleği bu ortak öneki yeniden kullanabilir. Soru öndeyse istekler ilk satırdan itibaren ayrışır. Soruyu uzun belgelerin ardından sona koymanın cevap kalitesini de artırabildiği bildirilmiştir (Anthropic belgeleri, 2026).">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="pea6-title pea6-desc">
      <title id="pea6-title">Sabit kısım önce, değişken kısım sonra</title>
      <desc id="pea6-desc">Üstte iki istek: her ikisi de uzun bir sabit kısımla başlıyor, sonunda farklı birer soru var; ortak önek yüzde 87. Altta iki istek: her ikisi de farklı bir soruyla başlıyor, ardından sabit kısım geliyor; ortak önek yüzde 2.</desc>

      <text class="t-sm t-b t-start" x="20" y="24">Sabit önce</text>
      <text class="t-xs t-tip t-end" x="700" y="24">ortak önek %87</text>
      <rect class="n-tip" x="20" y="40" width="520" height="30" rx="4" />
      <text class="t-xs t-on-tip" x="280" y="55">rol + görev + kurallar (aynı)</text>
      <rect class="n-accent" x="540" y="40" width="160" height="30" rx="4" />
      <text class="t-xs t-on-accent" x="620" y="55">Soru: cumartesi?</text>
      <rect class="n-tip" x="20" y="76" width="520" height="30" rx="4" />
      <text class="t-xs t-on-tip" x="280" y="91">rol + görev + kurallar (aynı)</text>
      <rect class="n-accent" x="540" y="76" width="160" height="30" rx="4" />
      <text class="t-xs t-on-accent" x="620" y="91">Soru: iade süresi?</text>
      <path class="l-tip l-dash" d="M540 34 V112" />

      <text class="t-sm t-b t-start" x="20" y="146">Soru önce</text>
      <text class="t-xs t-warn t-end" x="700" y="146">ortak önek %2</text>
      <rect class="n-accent" x="20" y="162" width="160" height="30" rx="4" />
      <text class="t-xs t-on-accent" x="100" y="177">Soru: cumartesi?</text>
      <rect class="n" x="180" y="162" width="520" height="30" rx="4" />
      <text class="t-xs" x="440" y="177">rol + görev + kurallar</text>
      <rect class="n-accent" x="20" y="198" width="160" height="30" rx="4" />
      <text class="t-xs t-on-accent" x="100" y="213">Soru: iade süresi?</text>
      <rect class="n" x="180" y="198" width="520" height="30" rx="4" />
      <text class="t-xs" x="440" y="213">rol + görev + kurallar</text>
      <path class="l-warn l-dash" d="M28 156 V234" />

      <text class="t-xs t-muted t-start" x="20" y="252">Kesikli çizgi: iki isteğin ayrışmaya başladığı yer. Oranlar bu sayfadaki Python örneğinden.</text>
    </svg>
  </DiagramFrame>
</template>
