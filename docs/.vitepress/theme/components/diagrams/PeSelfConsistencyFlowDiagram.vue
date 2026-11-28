<template>
  <DiagramFrame caption="Öz tutarlılığın üç adımı. Aynı düşünce zinciri prompt'u örnekleme açıkken birkaç kez gönderilir; her seferinde farklı bir yol üretilir. Her yolun son cevabı çıkarılır ve en sık çıkan cevap seçilir. Burada üç yol farklı biçimlerde 18'e varıyor, iki yanlış yol ise farklı cevaplara dağılıyor. Yollar temsilidir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="ped4-title ped4-desc">
      <title id="ped4-title">Öz tutarlılık: birkaç yol, çoğunluk oyu</title>
      <desc id="ped4-desc">Solda "CoT prompt'u, sıcaklık sıfırdan büyük" kutusu. Ondan beş yol kutusuna ok çıkar. Yolların cevapları 18, 25, 18, 24 ve 18. Cevaplardan sağdaki oylama kutusuna oklar gider: çoğunluk 18, beş oydan üçü.</desc>
      <defs>
        <marker id="ped4-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="106" width="150" height="78" rx="6" />
      <text class="t-sm t-b" x="95" y="130">CoT prompt'u</text>
      <text class="t-xs t-muted" x="95" y="150">aynı prompt, 5 istek</text>
      <text class="t-xs t-muted" x="95" y="166">sıcaklık &gt; 0</text>

      <path class="l l-thin" d="M170 145 C190 145 190 43 206 43" marker-end="url(#ped4-ah)" />
      <path class="l l-thin" d="M170 145 C190 145 190 94 206 94" marker-end="url(#ped4-ah)" />
      <path class="l l-thin" d="M170 145 H206" marker-end="url(#ped4-ah)" />
      <path class="l l-thin" d="M170 145 C190 145 190 196 206 196" marker-end="url(#ped4-ah)" />
      <path class="l l-thin" d="M170 145 C190 145 190 247 206 247" marker-end="url(#ped4-ah)" />

      <rect class="n" x="210" y="26" width="290" height="34" rx="5" />
      <text class="t-xs t-mono t-start" x="222" y="43">16 − 7 = 9; 9 × 2 = 18</text>
      <rect class="n" x="210" y="77" width="290" height="34" rx="5" />
      <text class="t-xs t-mono t-start" x="222" y="94">16 × 2 = 32; 32 − 7 = 25</text>
      <rect class="n" x="210" y="128" width="290" height="34" rx="5" />
      <text class="t-xs t-mono t-start" x="222" y="145">3 + 4 = 7; kalan 9; 9 × 2 = 18</text>
      <rect class="n" x="210" y="179" width="290" height="34" rx="5" />
      <text class="t-xs t-mono t-start" x="222" y="196">16 − 4 = 12; 12 × 2 = 24</text>
      <rect class="n" x="210" y="230" width="290" height="34" rx="5" />
      <text class="t-xs t-mono t-start" x="222" y="247">16 − 3 − 4 = 9; 9 × 2 = 18</text>

      <rect class="n-tip" x="516" y="28" width="56" height="30" rx="5" />
      <text class="t-sm t-b t-mono t-on-tip" x="544" y="43">18</text>
      <rect class="n-warn" x="516" y="79" width="56" height="30" rx="5" />
      <text class="t-sm t-b t-mono t-on-warn" x="544" y="94">25</text>
      <rect class="n-tip" x="516" y="130" width="56" height="30" rx="5" />
      <text class="t-sm t-b t-mono t-on-tip" x="544" y="145">18</text>
      <rect class="n-warn" x="516" y="181" width="56" height="30" rx="5" />
      <text class="t-sm t-b t-mono t-on-warn" x="544" y="196">24</text>
      <rect class="n-tip" x="516" y="232" width="56" height="30" rx="5" />
      <text class="t-sm t-b t-mono t-on-tip" x="544" y="247">18</text>

      <path class="l-tip" d="M572 43 C590 43 590 132 606 132" marker-end="url(#ped4-ah)" />
      <path class="l-tip" d="M572 145 H606" marker-end="url(#ped4-ah)" />
      <path class="l-tip" d="M572 247 C590 247 590 158 606 158" marker-end="url(#ped4-ah)" />

      <rect class="n-accent" x="610" y="100" width="90" height="90" rx="6" />
      <text class="t-xs t-on-accent" x="655" y="120">çoğunluk</text>
      <text class="t-lg t-mono t-on-accent" x="655" y="145">18</text>
      <text class="t-xs t-on-accent" x="655" y="170">5 oydan 3</text>
    </svg>
  </DiagramFrame>
</template>
