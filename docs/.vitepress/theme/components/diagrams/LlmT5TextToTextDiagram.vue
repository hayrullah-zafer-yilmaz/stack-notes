<template>
  <DiagramFrame caption="T5'in metinden metne çerçevesi. Çeviri, özetleme ve dilbilgisi yargısı gibi çok farklı görevler, girdinin başına eklenen kısa bir görev öneki ile ayırt edilir. Model her seferinde aynı işi yapar: bir metin okur ve bir metin yazar. Sınıflandırma görevinde bile cevap, not acceptable gibi bir kelime dizisidir.">
    <svg viewBox="0 0 720 266" role="img" aria-labelledby="lmj6-title lmj6-desc">
      <title id="lmj6-title">T5: her görev metin girer, metin çıkar</title>
      <desc id="lmj6-desc">Solda üç girdi: translate English to German önekiyle That is good, summarize önekiyle uzun bir haber, cola sentence önekiyle The course is jumping well. Hepsi ortadaki T5 kutusuna girer. Sağda çıktılar: Das ist gut, kısa bir özet ve not acceptable.</desc>
      <defs>
        <marker id="lmj6-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="24" width="270" height="52" rx="6" />
      <text class="t-sm t-mono t-accent" x="155" y="42">translate English to German:</text>
      <text class="t-xs" x="155" y="61">That is good.</text>

      <rect class="n" x="20" y="96" width="270" height="52" rx="6" />
      <text class="t-sm t-mono t-accent" x="155" y="114">summarize:</text>
      <text class="t-xs" x="155" y="133">uzun bir haber metni…</text>

      <rect class="n" x="20" y="168" width="270" height="52" rx="6" />
      <text class="t-sm t-mono t-accent" x="155" y="186">cola sentence:</text>
      <text class="t-xs" x="155" y="205">The course is jumping well.</text>

      <path class="l" d="M290 50 H326" marker-end="url(#lmj6-ah)" />
      <path class="l" d="M290 122 H326" marker-end="url(#lmj6-ah)" />
      <path class="l" d="M290 194 H326" marker-end="url(#lmj6-ah)" />

      <rect class="n-accent" x="330" y="24" width="110" height="196" rx="8" />
      <text class="t-lg t-on-accent" x="385" y="104">T5</text>
      <text class="t-xs t-on-accent" x="385" y="128">kodlayıcı</text>
      <text class="t-xs t-on-accent" x="385" y="144">+ kod çözücü</text>

      <path class="l" d="M440 50 H476" marker-end="url(#lmj6-ah)" />
      <path class="l" d="M440 122 H476" marker-end="url(#lmj6-ah)" />
      <path class="l" d="M440 194 H476" marker-end="url(#lmj6-ah)" />

      <rect class="n-tip" x="480" y="24" width="220" height="52" rx="6" />
      <text class="t-sm t-b t-on-tip" x="590" y="42">Das ist gut.</text>
      <text class="t-xs t-on-tip" x="590" y="61">çeviri</text>

      <rect class="n-tip" x="480" y="96" width="220" height="52" rx="6" />
      <text class="t-sm t-b t-on-tip" x="590" y="114">kısa bir özet</text>
      <text class="t-xs t-on-tip" x="590" y="133">özetleme</text>

      <rect class="n-tip" x="480" y="168" width="220" height="52" rx="6" />
      <text class="t-sm t-b t-on-tip" x="590" y="186">not acceptable</text>
      <text class="t-xs t-on-tip" x="590" y="205">dilbilgisi yargısı (CoLA)</text>

      <text class="t-xs t-muted" x="360" y="246">Girdi de çıktı da düz metindir: aynı model, aynı kayıp fonksiyonu, aynı eğitim yöntemi.</text>
    </svg>
  </DiagramFrame>
</template>
