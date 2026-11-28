<template>
  <DiagramFrame caption="Softmax, solda eksi de olabilen logitleri sağdaki olasılıklara çevirir. Sıralama korunur: en büyük logit en büyük olasılığı alır. Eksi logitler de küçük ama sıfırdan büyük bir olasılık alır. Beş olasılığın toplamı 1'dir.">
    <svg viewBox="0 0 720 266" role="img" aria-labelledby="lmf9-title lmf9-desc">
      <title id="lmf9-title">Softmax: logitlerden olasılıklara</title>
      <desc id="lmf9-desc">Solda beş çubuk: süt 2,1, uyudu 1,6, mama 0,88 sıfır çizgisinin üstünde; su −0,22 ve kemik −1,02 altında. Ortada softmax kutusu. Sağda beş olasılık çubuğu: süt 0,489, uyudu 0,297, mama 0,144, su 0,048, kemik 0,022.</desc>
      <defs>
        <marker id="lmf9-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="170" y="24">Logitler (herhangi bir sayı)</text>
      <path class="l-axis" d="M26 160 H314" />
      <text class="t-xs t-muted t-end" x="22" y="160">0</text>
      <rect class="n-warn" x="36" y="63.4" width="40" height="96.6" rx="2" />
      <text class="t-xs t-b" x="56" y="53.4">2,1</text>
      <text class="t-xs t-mono" x="56" y="250">süt</text>
      <rect class="n-warn" x="92" y="86.4" width="40" height="73.6" rx="2" />
      <text class="t-xs t-b" x="112" y="76.4">1,6</text>
      <text class="t-xs t-mono" x="112" y="250">uyudu</text>
      <rect class="n-warn" x="148" y="119.5" width="40" height="40.5" rx="2" />
      <text class="t-xs t-b" x="168" y="109.5">0,88</text>
      <text class="t-xs t-mono" x="168" y="250">mama</text>
      <rect class="n-warn" x="204" y="160" width="40" height="10.1" rx="2" />
      <text class="t-xs t-b" x="224" y="182.1">−0,22</text>
      <text class="t-xs t-mono" x="224" y="250">su</text>
      <rect class="n-warn" x="260" y="160" width="40" height="46.9" rx="2" />
      <text class="t-xs t-b" x="280" y="218.9">−1,02</text>
      <text class="t-xs t-mono" x="280" y="250">kemik</text>

      <rect class="n-accent" x="322" y="120" width="76" height="44" rx="6" />
      <text class="t-sm t-b t-on-accent" x="360" y="135">softmax</text>
      <text class="t-xs t-on-accent" x="360" y="151">e^z / toplam</text>
      <path class="l-accent" d="M398 142 H418" marker-end="url(#lmf9-ah)" />

      <text class="t-sm t-b" x="566" y="24">Olasılıklar (0 ile 1 arası, toplam 1)</text>
      <path class="l-axis" d="M420 230 H708" />
      <rect class="n-tip" x="430" y="63.7" width="40" height="166.3" rx="2" />
      <text class="t-xs t-b" x="450" y="53.7">0,489</text>
      <text class="t-xs t-mono" x="450" y="250">süt</text>
      <rect class="n-tip" x="486" y="129" width="40" height="101" rx="2" />
      <text class="t-xs t-b" x="506" y="119">0,297</text>
      <text class="t-xs t-mono" x="506" y="250">uyudu</text>
      <rect class="n-tip" x="542" y="181" width="40" height="49" rx="2" />
      <text class="t-xs t-b" x="562" y="171">0,144</text>
      <text class="t-xs t-mono" x="562" y="250">mama</text>
      <rect class="n-tip" x="598" y="213.7" width="40" height="16.3" rx="2" />
      <text class="t-xs t-b" x="618" y="203.7">0,048</text>
      <text class="t-xs t-mono" x="618" y="250">su</text>
      <rect class="n-tip" x="654" y="222.5" width="40" height="7.5" rx="2" />
      <text class="t-xs t-b" x="674" y="212.5">0,022</text>
      <text class="t-xs t-mono" x="674" y="250">kemik</text>
    </svg>
  </DiagramFrame>
</template>
