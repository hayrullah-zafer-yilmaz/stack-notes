<template>
  <DiagramFrame caption="Top-k = 3: en olası üç kelime tutulur, diğer beşinin olasılığı sıfırlanır. Kalan üç olasılığın toplamı 0.802'dir. Her biri bu toplama bölünerek yeniden ölçeklenir, böylece toplam yine 1 olur ve aralarındaki oran korunur.">
    <svg viewBox="0 0 720 206" role="img" aria-labelledby="lmg7-title lmg7-desc">
      <title id="lmg7-title">Top-k = 3 kesmesinden önce ve sonra olasılıklar</title>
      <desc id="lmg7-desc">Solda sekiz kelimenin olasılık çubukları ve üçüncü kelimenin altında kesikli bir k = 3 çizgisi. Sağda yalnızca üç çubuk kalır: güzel 0.506, sıcak 0.307, soğuk 0.186. Aradaki ok bölü 0.802 yazısını taşır.</desc>
      <defs>
        <marker id="lmg7-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="24">Önce: 8 aday</text>
      <text class="t-xs t-end" x="90" y="52">güzel</text>
      <rect class="n-info" x="98" y="45.5" width="89.4" height="13" rx="2" />
      <text class="t-xs t-muted t-start" x="193.4" y="52">0.406</text>
      <text class="t-xs t-end" x="90" y="72">sıcak</text>
      <rect class="n-info" x="98" y="65.5" width="54.2" height="13" rx="2" />
      <text class="t-xs t-muted t-start" x="158.2" y="72">0.246</text>
      <text class="t-xs t-end" x="90" y="92">soğuk</text>
      <rect class="n-info" x="98" y="85.5" width="32.9" height="13" rx="2" />
      <text class="t-xs t-muted t-start" x="136.9" y="92">0.149</text>
      <text class="t-xs t-end" x="90" y="112">güneşli</text>
      <rect class="n-strong" x="98" y="105.5" width="18" height="13" rx="2" />
      <text class="t-xs t-muted t-start" x="122" y="112">0.082</text>
      <text class="t-xs t-end" x="90" y="132">bulutlu</text>
      <rect class="n-strong" x="98" y="125.5" width="12.1" height="13" rx="2" />
      <text class="t-xs t-muted t-start" x="116.1" y="132">0.055</text>
      <text class="t-xs t-end" x="90" y="152">nemli</text>
      <rect class="n-strong" x="98" y="145.5" width="7.3" height="13" rx="2" />
      <text class="t-xs t-muted t-start" x="111.3" y="152">0.033</text>
      <text class="t-xs t-end" x="90" y="172">kötü</text>
      <rect class="n-strong" x="98" y="165.5" width="4.4" height="13" rx="2" />
      <text class="t-xs t-muted t-start" x="108.4" y="172">0.020</text>
      <text class="t-xs t-end" x="90" y="192">masa</text>
      <rect class="n-strong" x="98" y="185.5" width="1.6" height="13" rx="2" />
      <text class="t-xs t-muted t-start" x="105.6" y="192">0.007</text>
      <path class="l-axis" d="M98 40 V204" />
      <path class="l-warn l-dash" d="M70 102 H340" />
      <text class="t-xs t-b t-warn t-end" x="340" y="94">k = 3 sınırı</text>
      <text class="t-sm t-b t-start" x="430" y="24">Sonra: 3 aday, toplam yine 1</text>
      <text class="t-xs t-end" x="500" y="52">güzel</text>
      <rect class="n-accent" x="508" y="45.5" width="111.4" height="13" rx="2" />
      <text class="t-xs t-muted t-start" x="625.4" y="52">0.506</text>
      <text class="t-xs t-end" x="500" y="72">sıcak</text>
      <rect class="n-accent" x="508" y="65.5" width="67.6" height="13" rx="2" />
      <text class="t-xs t-muted t-start" x="581.6" y="72">0.307</text>
      <text class="t-xs t-end" x="500" y="92">soğuk</text>
      <rect class="n-accent" x="508" y="85.5" width="41" height="13" rx="2" />
      <text class="t-xs t-muted t-start" x="555" y="92">0.186</text>
      <path class="l-axis" d="M508 40 V104" />
      <path class="l-accent" d="M360 72 H420" marker-end="url(#lmg7-ah)" />
      <text class="t-xs t-b t-accent" x="390" y="128">÷ 0.802</text>
      <text class="t-xs t-muted" x="390" y="144">yeniden ölçekle</text>
      <text class="t-xs t-muted" x="575" y="128">güneşli, bulutlu, nemli, kötü ve masa</text>
      <text class="t-xs t-muted" x="575" y="144">artık hiç seçilemez</text>
    </svg>
  </DiagramFrame>
</template>
