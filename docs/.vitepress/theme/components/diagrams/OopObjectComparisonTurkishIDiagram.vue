<template>
  <DiagramFrame caption="Büyük-küçük harf eşleri kültüre göre değişir. Türkçede (tr-TR) i'nin büyüğü İ, ı'nın büyüğü I'dır; bu yüzden title büyütülünce TİTLE olur ve FILE ile file büyük-küçük harf yok sayılsa bile eşit çıkmaz. Değişmez kültürde (InvariantCulture) i ile I eştir, ı ve İ ise hiçbir harfe dönüşmez.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="c404c-title c404c-desc">
      <title id="c404c-title">Türkçede ve değişmez kültürde I harfinin eşleri</title>
      <desc id="c404c-desc">İki panel. Sol panel tr-TR: küçük i ile büyük İ arasında ve küçük ı ile büyük I arasında çift yönlü oklar. Altında "title" büyütülünce "TİTLE", büyük-küçük harf yok sayılarak FILE ile file karşılaştırması -1. Sağ panel InvariantCulture: i ile I arasında çift yönlü ok; ı ve İ oksuz, dönüşmez. Altında "TITLE" ve karşılaştırma sonucu 0.</desc>
      <defs>
        <marker id="c404c-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="10" y="10" width="340" height="240" rx="10" />
      <rect class="n-ghost" x="370" y="10" width="340" height="240" rx="10" />
      <text class="t-sm t-b" x="180" y="34">tr-TR</text>
      <text class="t-sm t-b" x="540" y="34">InvariantCulture</text>

      <text class="t-xs t-muted t-start" x="26" y="80">küçük</text>
      <text class="t-xs t-muted t-start" x="26" y="150">büyük</text>
      <text class="t-xs t-muted t-start" x="386" y="80">küçük</text>
      <text class="t-xs t-muted t-start" x="386" y="150">büyük</text>

      <rect class="n-accent" x="118" y="60" width="44" height="40" rx="6" />
      <text class="t-lg t-mono t-on-accent" x="140" y="80">i</text>
      <rect class="n-accent" x="118" y="130" width="44" height="40" rx="6" />
      <text class="t-lg t-mono t-on-accent" x="140" y="150">İ</text>
      <path class="l" d="M140 103 V127" marker-start="url(#c404c-ah)" marker-end="url(#c404c-ah)" />

      <rect class="n-accent" x="228" y="60" width="44" height="40" rx="6" />
      <text class="t-lg t-mono t-on-accent" x="250" y="80">ı</text>
      <rect class="n-accent" x="228" y="130" width="44" height="40" rx="6" />
      <text class="t-lg t-mono t-on-accent" x="250" y="150">I</text>
      <path class="l" d="M250 103 V127" marker-start="url(#c404c-ah)" marker-end="url(#c404c-ah)" />

      <text class="t-xs t-mono" x="180" y="198">"title" → "TİTLE"</text>
      <text class="t-xs t-mono t-danger" x="180" y="222">Compare("FILE", "file", IgnoreCase) → -1</text>

      <rect class="n-accent" x="478" y="60" width="44" height="40" rx="6" />
      <text class="t-lg t-mono t-on-accent" x="500" y="80">i</text>
      <rect class="n-accent" x="478" y="130" width="44" height="40" rx="6" />
      <text class="t-lg t-mono t-on-accent" x="500" y="150">I</text>
      <path class="l" d="M500 103 V127" marker-start="url(#c404c-ah)" marker-end="url(#c404c-ah)" />

      <rect class="n" x="588" y="60" width="44" height="40" rx="6" />
      <text class="t-lg t-mono" x="610" y="80">ı</text>
      <rect class="n" x="588" y="130" width="44" height="40" rx="6" />
      <text class="t-lg t-mono" x="610" y="150">İ</text>
      <text class="t-xs t-muted t-start" x="640" y="115">dönüşmez</text>

      <text class="t-xs t-mono" x="540" y="198">"title" → "TITLE"</text>
      <text class="t-xs t-mono t-tip" x="540" y="222">Compare("FILE", "file", IgnoreCase) → 0</text>
    </svg>
  </DiagramFrame>
</template>
