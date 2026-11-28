<template>
  <DiagramFrame caption="Aynı hedefe iki yol. Kısa yol 10 adımdır ama iki halı karesinden geçer (halıya girmek 3 birim enerji, zemine girmek 1 birim). Uzun yol 12 adımdır ve 12 birim enerji harcar. Bedel = enerji + w × adım; w zamanın ne kadar önemsendiğini söyler. w = 0,5 iken uzun yol, w = 2 iken kısa yol daha az bedelli, yani daha faydalıdır.">
    <svg viewBox="0 0 720 340" role="img" aria-labelledby="yzh11-title yzh11-desc">
      <title id="yzh11-title">Halılı ızgarada iki yolun faydası</title>
      <desc id="yzh11-desc">Solda beşe beş bir ızgara vardır; ortadaki sütunda iki halı karesi bulunur. Kısa yol halının üzerinden, uzun yol en alt sıradan dolaşarak şarj istasyonuna gider. Sağdaki tabloda kısa yol için 10 adım, 14 enerji, w 0,5 iken bedel 19, w 2 iken bedel 34; uzun yol için 12 adım, 12 enerji, bedel 18 ve 36 yazar. Her sütunda daha düşük bedel vurgulanmıştır.</desc>
      <defs>
        <marker id="yzh11-ah-info" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-info" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzh11-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b" x="170" y="30">Halılı ızgara</text>
      <rect class="n-plain" x="40" y="50" width="52" height="52" />
      <rect class="n-plain" x="92" y="50" width="52" height="52" />
      <rect class="n-plain" x="144" y="50" width="52" height="52" />
      <rect class="n-strong" x="196" y="50" width="52" height="52" />
      <rect class="n-tip" x="248" y="50" width="52" height="52" />
      <rect class="n-plain" x="40" y="102" width="52" height="52" />
      <rect class="n-strong" x="92" y="102" width="52" height="52" />
      <rect class="n-warn" x="144" y="102" width="52" height="52" />
      <rect class="n-strong" x="196" y="102" width="52" height="52" />
      <rect class="n-plain" x="248" y="102" width="52" height="52" />
      <rect class="n-plain" x="40" y="154" width="52" height="52" />
      <rect class="n-strong" x="92" y="154" width="52" height="52" />
      <rect class="n-warn" x="144" y="154" width="52" height="52" />
      <rect class="n-strong" x="196" y="154" width="52" height="52" />
      <rect class="n-plain" x="248" y="154" width="52" height="52" />
      <rect class="n-plain" x="40" y="206" width="52" height="52" />
      <rect class="n-strong" x="92" y="206" width="52" height="52" />
      <rect class="n-plain" x="144" y="206" width="52" height="52" />
      <rect class="n-plain" x="196" y="206" width="52" height="52" />
      <rect class="n-plain" x="248" y="206" width="52" height="52" />
      <rect class="n-plain" x="40" y="258" width="52" height="52" />
      <rect class="n-plain" x="92" y="258" width="52" height="52" />
      <rect class="n-plain" x="144" y="258" width="52" height="52" />
      <rect class="n-plain" x="196" y="258" width="52" height="52" />
      <rect class="n-plain" x="248" y="258" width="52" height="52" />
      <text class="t-xs t-on-warn" x="178" y="128">halı</text>
      <text class="t-xs t-on-warn" x="178" y="180">halı</text>
      <text class="t-xs t-on-tip" x="274" y="66">şarj</text>
      <path class="l-info l-dash" d="M66 70 H156 V226 H268 V96" marker-end="url(#yzh11-ah-info)" />
      <path class="l-accent" d="M60 76 V290 H176 V238 H280 V96" marker-end="url(#yzh11-ah-accent)" />
      <circle class="dot-accent" cx="66" cy="76" r="9" />

      <text class="t-b" x="520" y="30">Bedel karşılaştırması</text>
      <text class="t-xs t-muted t-start" x="344" y="76">yol</text>
      <text class="t-xs t-muted" x="495" y="76">adım</text>
      <text class="t-xs t-muted" x="550" y="76">enerji</text>
      <text class="t-xs t-muted" x="610" y="68">bedel</text>
      <text class="t-xs t-muted" x="610" y="84">w = 0,5</text>
      <text class="t-xs t-muted" x="670" y="68">bedel</text>
      <text class="t-xs t-muted" x="670" y="84">w = 2</text>
      <path class="l l-thin" d="M340 96 H700" />

      <path class="l-info l-dash" d="M344 120 H366" />
      <text class="t-sm t-start" x="374" y="120">kısa (halıdan)</text>
      <text class="t-sm" x="495" y="120">10</text>
      <text class="t-sm" x="550" y="120">14</text>
      <text class="t-sm" x="610" y="120">19</text>
      <rect class="n-accent" x="648" y="106" width="44" height="28" rx="4" />
      <text class="t-sm t-b t-on-accent" x="670" y="120">34</text>

      <path class="l-accent" d="M344 160 H366" />
      <text class="t-sm t-start" x="374" y="160">uzun (dolaşan)</text>
      <text class="t-sm" x="495" y="160">12</text>
      <text class="t-sm" x="550" y="160">12</text>
      <rect class="n-accent" x="588" y="146" width="44" height="28" rx="4" />
      <text class="t-sm t-b t-on-accent" x="610" y="160">18</text>
      <text class="t-sm" x="670" y="160">36</text>
      <path class="l l-thin" d="M340 180 H700" />

      <text class="t-sm" x="520" y="218">bedel = enerji + w × adım</text>
      <text class="t-sm" x="520" y="242">fayda = −bedel</text>
      <text class="t-xs t-muted" x="520" y="266">w: bir adımlık zamanın kaç enerji birimi sayıldığı</text>

      <rect class="n-warn" x="380" y="296" width="20" height="16" />
      <text class="t-xs t-start" x="408" y="304">halı (enerji 3)</text>
      <rect class="n-plain" x="520" y="296" width="20" height="16" />
      <text class="t-xs t-start" x="548" y="304">zemin (enerji 1)</text>
    </svg>
  </DiagramFrame>
</template>
