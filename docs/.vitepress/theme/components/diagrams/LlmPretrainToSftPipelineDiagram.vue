<template>
  <DiagramFrame caption="Bir LLM'in eğitim hattı. Ön eğitim ham metinden taban modeli çıkarır. İsteğe bağlı ara aşamada model yeni, alana ya da göreve özgü etiketsiz metinle eğitilmeye devam eder. Talimat ayarı ve denetimli ince ayar (SFT) modele istenen işi yapmayı öğretir. Tercih hizalaması (RLHF, DPO) ileriki bir bölümün konusudur.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="lmm1-title lmm1-desc">
      <title id="lmm1-title">Ön eğitimden kullanıma hazır modele eğitim hattı</title>
      <desc id="lmm1-desc">Soldan sağa beş kutu: ham metin, ön eğitim, taban model, talimat ayarı ve SFT, kesikli çizgili tercih hizalaması. Taban modelden aşağıya, sürdürülen ön eğitim, DAPT ve TAPT'yi içeren isteğe bağlı bir ara aşama kutusu iner ve oradan talimat ayarına geri bir ok çıkar. Talimat ayarından ve tercih hizalamasından sağ alttaki asistan model kutusuna oklar gider.</desc>
      <defs>
        <marker id="lmm1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lmm1-ah-info" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-info" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-muted" x="219" y="36">aşama 1</text>
      <text class="t-xs t-muted" x="501" y="36">aşama 3</text>
      <text class="t-xs t-muted" x="642" y="36">aşama 4 · ileride</text>

      <rect class="n" x="20" y="50" width="116" height="70" rx="6" />
      <text class="t-sm t-b" x="78" y="70">Ham metin</text>
      <text class="t-xs t-muted" x="78" y="89">web, kitap, kod</text>
      <text class="t-xs t-muted" x="78" y="105">trilyon token</text>

      <rect class="n-accent" x="161" y="50" width="116" height="70" rx="6" />
      <text class="t-sm t-b t-on-accent" x="219" y="70">Ön eğitim</text>
      <text class="t-xs t-on-accent" x="219" y="89">sonraki token'ı</text>
      <text class="t-xs t-on-accent" x="219" y="105">tahmin etmek</text>

      <rect class="n-strong" x="302" y="50" width="116" height="70" rx="6" />
      <text class="t-sm t-b" x="360" y="70">Taban model</text>
      <text class="t-xs t-muted" x="360" y="89">metni sürdürür,</text>
      <text class="t-xs t-muted" x="360" y="105">talimat bilmez</text>

      <rect class="n-accent" x="443" y="50" width="116" height="70" rx="6" />
      <text class="t-sm t-b t-on-accent" x="501" y="70">Talimat ayarı</text>
      <text class="t-xs t-on-accent" x="501" y="89">SFT: talimat +</text>
      <text class="t-xs t-on-accent" x="501" y="105">örnek cevap</text>

      <rect class="n-ghost" x="584" y="50" width="116" height="70" rx="6" />
      <text class="t-sm t-b t-muted" x="642" y="70">Tercih</text>
      <text class="t-sm t-b t-muted" x="642" y="88">hizalaması</text>
      <text class="t-xs t-muted" x="642" y="106">RLHF, DPO</text>

      <path class="l" d="M136 85 H157" marker-end="url(#lmm1-ah)" />
      <path class="l" d="M277 85 H298" marker-end="url(#lmm1-ah)" />
      <path class="l" d="M418 85 H439" marker-end="url(#lmm1-ah)" />
      <path class="l l-dash" d="M559 85 H580" marker-end="url(#lmm1-ah)" />

      <rect class="n-info" x="100" y="170" width="318" height="92" rx="6" />
      <text class="t-sm t-b t-on-info" x="259" y="190">Aşama 2: uyarlama (isteğe bağlı)</text>
      <text class="t-xs t-on-info" x="259" y="212">Sürdürülen ön eğitim: yeni metinle devam</text>
      <text class="t-xs t-on-info" x="259" y="230">DAPT: alanın etiketsiz metniyle devam</text>
      <text class="t-xs t-on-info" x="259" y="248">TAPT: görevin etiketsiz metniyle devam</text>

      <path class="l-info" d="M360 120 V166" marker-end="url(#lmm1-ah-info)" />
      <path class="l-info" d="M418 200 H470 V124" marker-end="url(#lmm1-ah-info)" />

      <rect class="n-tip" x="584" y="180" width="116" height="72" rx="6" />
      <text class="t-sm t-b t-on-tip" x="642" y="200">Asistan model</text>
      <text class="t-xs t-on-tip" x="642" y="219">talimat izler,</text>
      <text class="t-xs t-on-tip" x="642" y="235">sohbet eder</text>

      <path class="l" d="M530 120 V216 H580" marker-end="url(#lmm1-ah)" />
      <path class="l l-dash" d="M642 120 V176" marker-end="url(#lmm1-ah)" />

      <text class="t-xs t-muted t-start" x="20" y="280">Kesikli çizgi: ileriki bir bölümde anlatılan aşama.</text>
    </svg>
  </DiagramFrame>
</template>
