<template>
  <DiagramFrame caption="Planla ve çöz makalesinde kullanılan iki aşamalı cevap çıkarma. Birinci çağrıda model plan ve çözümü yazar. İkinci çağrıda soru, tetikleyici ve bu çözüm, sonuna yalnızca rakamla cevap isteyen bir cümle eklenerek yeniden gönderilir; model bu kez yalnızca sayıyı yazar. Bugün aynı iş, cevabı ayrı bir alana yazdırarak tek çağrıda da yapılabilir.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="ped15-title ped15-desc">
      <title id="ped15-title">İki aşamalı cevap çıkarma</title>
      <desc id="ped15-desc">Üst sıra, birinci aşama: soru ve PS+ tetikleyicisi kutusu, model, plan ve çözüm kutusu. Plan ve çözüm kutusundan aşağı inen ok: çözüm prompt'a eklenir. Alt sıra, ikinci aşama: soru, tetikleyici, çözüm ve "Bu nedenle, cevap (rakamla):" kutusu, model, sonuç kutusu 10.</desc>
      <defs>
        <marker id="ped15-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="ped15-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="20">1. aşama: akıl yürütme</text>
      <rect class="n" x="20" y="32" width="220" height="72" rx="6" />
      <text class="t-xs" x="130" y="58">Soru</text>
      <text class="t-xs" x="130" y="78">+ PS+ tetikleyicisi</text>

      <path class="l" d="M240 68 H266" marker-end="url(#ped15-ah)" />
      <rect class="n-accent" x="270" y="48" width="80" height="40" rx="6" />
      <text class="t-sm t-b t-on-accent" x="310" y="68">model</text>
      <path class="l" d="M350 68 H376" marker-end="url(#ped15-ah)" />

      <rect class="n-info" x="380" y="32" width="320" height="72" rx="6" />
      <text class="t-xs t-mono t-on-info" x="540" y="50">Plan: 1. ... 2. ... 3. ... 4. ...</text>
      <text class="t-xs t-mono t-on-info" x="540" y="68">Çözüm: Adım 1: ... Adım 4: ...</text>
      <text class="t-xs t-on-info" x="540" y="88">uzun, biçimi serbest metin</text>

      <path class="l-accent" d="M540 104 V128 H170 V152" marker-end="url(#ped15-ah-accent)" />
      <text class="t-xs t-muted" x="355" y="120">çözüm prompt'a eklenir</text>

      <text class="t-sm t-b t-start" x="20" y="148">2. aşama</text>
      <rect class="n" x="20" y="156" width="300" height="90" rx="6" />
      <text class="t-xs" x="170" y="178">Soru + tetikleyici</text>
      <text class="t-xs t-accent" x="170" y="198">+ 1. aşamanın çözümü</text>
      <text class="t-xs t-mono" x="170" y="222">Bu nedenle, cevap (rakamla):</text>

      <path class="l" d="M320 201 H366" marker-end="url(#ped15-ah)" />
      <rect class="n-accent" x="370" y="181" width="80" height="40" rx="6" />
      <text class="t-sm t-b t-on-accent" x="410" y="201">model</text>
      <path class="l" d="M450 201 H486" marker-end="url(#ped15-ah)" />

      <rect class="n-tip" x="490" y="166" width="210" height="70" rx="6" />
      <text class="t-lg t-mono t-on-tip" x="595" y="194">10</text>
      <text class="t-xs t-on-tip" x="595" y="218">yalnızca sayı, kolay okunur</text>
    </svg>
  </DiagramFrame>
</template>
