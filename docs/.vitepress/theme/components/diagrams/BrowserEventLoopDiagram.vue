<template>
  <DiagramFrame caption="HTML Standardı'na göre tarayıcı olay döngüsünün bir turu: kuyruktan tek bir görev çalışır, ardından mikro görev kuyruğu tamamen boşaltılır. Render fırsatı varsa (60 Hz ekranda yaklaşık 16,7 ms'de bir) requestAnimationFrame, stil, yerleşim ve boyama adımları çalışır. Boşta zaman kalırsa requestIdleCallback çağrılır ve döngü baştan başlar.">
    <svg viewBox="0 0 720 390" role="img" aria-labelledby="bel-title bel-desc">
      <title id="bel-title">Tarayıcı olay döngüsü</title>
      <desc id="bel-desc">Solda görev kuyrukları ve mikro görev kuyruğu. Ortada dört adım: görevi çalıştır, mikro görevleri boşalt, render fırsatı mı diye bak, boşta kalırsa requestIdleCallback. Sağda render adımları: resize ve scroll olayları, requestAnimationFrame, stil, yerleşim, IntersectionObserver, boyama. Bir çizgi döngüyü başa bağlar.</desc>
      <defs>
        <marker id="bel-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="bel-ah-warn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="bel-ah-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <path class="l l-dash" d="M330 350 V368 H8 V8 H330 V38" marker-end="url(#bel-ah)" />
      <text class="t-xs t-muted t-start" x="16" y="380">Döngü baştan başlar</text>

      <rect class="n-warn" x="20" y="20" width="170" height="100" rx="6" />
      <text class="t-sm t-b t-on-warn" x="105" y="36">Görev kuyrukları</text>
      <text class="t-xs t-on-warn" x="105" y="56">Kullanıcı olayları</text>
      <text class="t-xs t-on-warn" x="105" y="72">Zamanlayıcılar</text>
      <text class="t-xs t-on-warn" x="105" y="88">Ağ yanıtları</text>
      <text class="t-xs t-mono t-on-warn" x="105" y="104">postMessage</text>

      <rect class="n-warn" x="20" y="135" width="170" height="60" rx="6" />
      <text class="t-sm t-b t-on-warn" x="105" y="155">Mikro görev kuyruğu</text>
      <text class="t-xs t-on-warn" x="105" y="176">Promise · queueMicrotask</text>

      <path class="l-warn" d="M190 70 H228" marker-end="url(#bel-ah-warn)" />
      <path class="l-warn l-dash" d="M190 165 H228" marker-end="url(#bel-ah-warn)" />

      <rect class="n-accent" x="230" y="40" width="200" height="60" rx="6" />
      <text class="t-b t-on-accent" x="330" y="60">1. Bir görevi çalıştır</text>
      <text class="t-xs t-on-accent" x="330" y="81">Seçilen kuyruktaki en eski görev</text>

      <path class="l" d="M330 100 V133" marker-end="url(#bel-ah)" />

      <rect class="n" x="230" y="135" width="200" height="60" rx="6" />
      <text class="t-b" x="330" y="155">2. Mikro görevler</text>
      <text class="t-xs t-muted" x="330" y="176">Kuyruk boşalana dek hepsi</text>

      <path class="l" d="M330 195 V218" marker-end="url(#bel-ah)" />

      <rect class="n" x="230" y="220" width="200" height="50" rx="6" />
      <text class="t-b" x="330" y="245">3. Render fırsatı mı?</text>

      <path class="l" d="M330 270 V298" marker-end="url(#bel-ah)" />
      <text class="t-xs t-muted t-start" x="340" y="284">hayır</text>

      <rect class="n" x="230" y="300" width="200" height="50" rx="6" />
      <text class="t-sm t-b" x="330" y="316">4. Boşta zaman varsa</text>
      <text class="t-xs t-mono t-muted" x="330" y="335">requestIdleCallback</text>

      <path class="l-tip" d="M430 245 H463" marker-end="url(#bel-ah-tip)" />
      <text class="t-xs t-tip" x="447" y="234">evet</text>

      <rect class="n-ghost" x="465" y="14" width="245" height="290" rx="10" />
      <text class="t-sm t-b t-tip" x="587" y="32">Render adımları</text>
      <rect class="n-tip" x="477" y="48" width="220" height="28" rx="6" />
      <text class="t-sm t-on-tip" x="587" y="62">resize / scroll olayları</text>
      <rect class="n-tip" x="477" y="84" width="220" height="28" rx="6" />
      <text class="t-sm t-mono t-on-tip" x="587" y="98">requestAnimationFrame</text>
      <rect class="n-tip" x="477" y="120" width="220" height="28" rx="6" />
      <text class="t-sm t-on-tip" x="587" y="134">Stil hesaplama (style)</text>
      <rect class="n-tip" x="477" y="156" width="220" height="28" rx="6" />
      <text class="t-sm t-on-tip" x="587" y="170">Yerleşim (layout)</text>
      <rect class="n-tip" x="477" y="192" width="220" height="28" rx="6" />
      <text class="t-sm t-mono t-on-tip" x="587" y="206">IntersectionObserver</text>
      <rect class="n-tip" x="477" y="228" width="220" height="28" rx="6" />
      <text class="t-sm t-on-tip" x="587" y="242">Boyama (paint)</text>
      <text class="t-xs t-muted" x="587" y="282">60 Hz ekranda ≈ 16,7 ms'de bir</text>

      <path class="l" d="M587 304 V325 H432" marker-end="url(#bel-ah)" />
    </svg>
  </DiagramFrame>
</template>
