<template>
  <DiagramFrame caption="SPLADE'in çalışma biçimi, makaledeki “bow legs” örneğiyle. BERT her token için sözlükteki 30.522 sözcüğün hepsine bir puan üretir. Puanlar ReLU ve log(1 + x) ile işlenip toplanır; düzenlileştirme sayesinde çoğu sıfır kalır. Sonuçta metinde geçen sözcüklerin yanında, geçmeyen ilgili sözcükler de ağırlık alır. Ağırlıklar makaledeki örnekten alındı.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="vca12-title vca12-desc">
      <title id="vca12-title">SPLADE: öğrenilmiş seyrek vektör ve sözcük genişletme</title>
      <desc id="vca12-desc">Solda bow legs metni. Okla BERT ve maskeli dil modeli başlığı kutusuna gider. Oradan ReLU, log ve toplama kutusuna, oradan sağdaki seyrek vektöre gidilir. Sağdaki vektörde iki grup sözcük var: metinde geçenler ve metinde geçmeyen genişletme sözcükleri; genişletme sözcükleri leg 1,62, arrow 0,7, exercise 0,64. Altta geri kalan on binlerce boyutun sıfır olduğu yazar.</desc>
      <defs>
        <marker id="vca12-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="16" y="100" width="110" height="44" rx="6" />
      <text class="t-sm t-mono" x="71" y="122">"bow legs"</text>
      <path class="l" d="M126 122 H150" marker-end="url(#vca12-ah)" />

      <rect class="n-strong" x="154" y="86" width="150" height="72" rx="6" />
      <text class="t-sm t-b" x="229" y="108">BERT +</text>
      <text class="t-sm t-b" x="229" y="126">MLM başlığı</text>
      <text class="t-xs t-muted" x="229" y="146">her token: 30.522 puan</text>
      <path class="l" d="M304 122 H328" marker-end="url(#vca12-ah)" />

      <rect class="n-strong" x="332" y="86" width="130" height="72" rx="6" />
      <text class="t-sm t-b" x="397" y="108">ReLU</text>
      <text class="t-sm t-b t-mono" x="397" y="126">log(1 + x)</text>
      <text class="t-xs t-muted" x="397" y="146">konumlar boyunca topla</text>
      <path class="l" d="M462 122 H486" marker-end="url(#vca12-ah)" />

      <rect class="n-info" x="490" y="22" width="214" height="84" rx="6" />
      <text class="t-xs t-b t-on-info" x="597" y="38">metinde geçen sözcükler</text>
      <text class="t-sm t-mono t-on-info t-start" x="506" y="62">bow</text>
      <text class="t-sm t-mono t-on-info t-start" x="506" y="86">legs</text>
      <text class="t-xs t-on-info t-end" x="690" y="74">ağırlık modelden</text>

      <rect class="n-tip" x="490" y="118" width="214" height="104" rx="6" />
      <text class="t-xs t-b t-on-tip" x="597" y="134">genişletme: metinde yok</text>
      <text class="t-sm t-mono t-on-tip t-start" x="506" y="158">leg</text>
      <text class="t-sm t-mono t-on-tip t-end" x="690" y="158">1,62</text>
      <text class="t-sm t-mono t-on-tip t-start" x="506" y="182">arrow</text>
      <text class="t-sm t-mono t-on-tip t-end" x="690" y="182">0,7</text>
      <text class="t-sm t-mono t-on-tip t-start" x="506" y="206">exercise</text>
      <text class="t-sm t-mono t-on-tip t-end" x="690" y="206">0,64</text>

      <text class="t-xs t-muted" x="597" y="244">geri kalan on binlerce boyut: 0</text>
      <text class="t-xs t-muted" x="300" y="200">düzenlileştirme (FLOPS) sıfır olmayan</text>
      <text class="t-xs t-muted" x="300" y="216">değerlerin sayısını küçük tutar</text>
    </svg>
  </DiagramFrame>
</template>
