<template>
  <DiagramFrame caption="Sembolik bir sistem olguları ve kuralları okunabilir semboller olarak tutar. Çıkarım adımı kuraldaki X değişkeninin yerine bilinen adları koyar ve yeni olgular üretir. Her yeni olgunun hangi olgu ve kuraldan geldiği kayıtlıdır, bu yüzden sistem sonucunu açıklayabilir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="yzb1-title yzb1-desc">
      <title id="yzb1-title">Sembolik akıl yürütmenin adımları</title>
      <desc id="yzb1-desc">Solda üç olgu (insan sokrates, insan hipatya, kedi tekir) ve bir kural (eğer insan X ise ölümlü X) bulunur. İkisi ortadaki çıkarım kutusuna girer. Çıkarım sağdaki yeni olguları üretir: ölümlü sokrates ve ölümlü hipatya. Altta, sonucun hangi olgu ve kuraldan geldiğini gösteren bir açıklama izi vardır.</desc>
      <defs>
        <marker id="yzb1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzb1-ah-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="20" y="20" width="200" height="115" rx="6" />
      <text class="t-b t-on-info" x="120" y="42">Olgular</text>
      <text class="t-sm t-mono t-on-info" x="120" y="70">insan(sokrates)</text>
      <text class="t-sm t-mono t-on-info" x="120" y="92">insan(hipatya)</text>
      <text class="t-sm t-mono t-on-info" x="120" y="114">kedi(tekir)</text>

      <rect class="n-strong" x="20" y="160" width="200" height="85" rx="6" />
      <text class="t-b" x="120" y="182">Kural K1</text>
      <text class="t-sm t-mono" x="120" y="206">EĞER insan(X)</text>
      <text class="t-sm t-mono" x="120" y="226">İSE ölümlü(X)</text>

      <rect class="n-accent" x="270" y="95" width="170" height="85" rx="6" />
      <text class="t-b t-on-accent" x="355" y="118">Çıkarım</text>
      <text class="t-sm t-on-accent" x="355" y="142">X yerine bilinen</text>
      <text class="t-sm t-on-accent" x="355" y="160">adları koyar</text>

      <path class="l" d="M220 78 H245 V125 H266" marker-end="url(#yzb1-ah)" />
      <path class="l" d="M220 202 H245 V150 H266" marker-end="url(#yzb1-ah)" />

      <rect class="n-tip" x="490" y="85" width="210" height="105" rx="6" />
      <text class="t-b t-on-tip" x="595" y="108">Yeni olgular</text>
      <text class="t-sm t-mono t-on-tip" x="595" y="136">ölümlü(sokrates)</text>
      <text class="t-sm t-mono t-on-tip" x="595" y="160">ölümlü(hipatya)</text>

      <path class="l-tip" d="M440 137 H486" marker-end="url(#yzb1-ah-tip)" />

      <rect class="n-ghost" x="270" y="215" width="430" height="58" rx="6" />
      <text class="t-sm t-b" x="485" y="234">Açıklama izi</text>
      <text class="t-xs t-muted" x="485" y="256">ölümlü(sokrates), çünkü insan(sokrates) ve kural K1</text>
      <path class="l l-dash" d="M595 190 V211" marker-end="url(#yzb1-ah)" />
    </svg>
  </DiagramFrame>
</template>
