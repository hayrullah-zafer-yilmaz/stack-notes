<template>
  <DiagramFrame caption="Depo&lt;T&gt; tek bir tanımdır, ama her kapalı tür kendi statik alanlarını alır: Depo&lt;int&gt;, Depo&lt;string&gt; ve Depo&lt;double&gt;'ın sayaçları birbirinden bağımsızdır. Bütün depoları sayan değer, genel olmayan DepoSayaci sınıfında tek kopya olarak durur.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="c307b-title c307b-desc">
      <title id="c307b-title">Genel bir sınıfın her kapalı türü için ayrı statik alan</title>
      <desc id="c307b-desc">Üstte class Depo&lt;T&gt; kutusu. Ondan üç kapalı türe ok iner: Depo&lt;int&gt; için OlusturulanSayisi 2, Depo&lt;string&gt; için 1, Depo&lt;double&gt; için 0. Depo&lt;int&gt; ve Depo&lt;string&gt; kutularından çıkan kesikli oklar alttaki tek bir kutuya gider: DepoSayaci.Toplam 3.</desc>
      <defs>
        <marker id="c307b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="250" y="16" width="220" height="40" rx="6" />
      <text class="t-sm t-mono t-b" x="360" y="36">class Depo&lt;T&gt;</text>
      <text class="t-xs t-muted t-start" x="482" y="36">tanım bir tane</text>

      <path class="l-thin" d="M320 56 L144 96" marker-end="url(#c307b-ah)" />
      <path class="l-thin" d="M360 56 V96" marker-end="url(#c307b-ah)" />
      <path class="l-thin" d="M400 56 L576 96" marker-end="url(#c307b-ah)" />

      <rect class="n-accent" x="40" y="100" width="200" height="60" rx="6" />
      <text class="t-sm t-mono t-b t-on-accent" x="140" y="122">Depo&lt;int&gt;</text>
      <text class="t-xs t-mono t-on-accent" x="140" y="145">OlusturulanSayisi = 2</text>
      <rect class="n-accent" x="260" y="100" width="200" height="60" rx="6" />
      <text class="t-sm t-mono t-b t-on-accent" x="360" y="122">Depo&lt;string&gt;</text>
      <text class="t-xs t-mono t-on-accent" x="360" y="145">OlusturulanSayisi = 1</text>
      <rect class="n-accent" x="480" y="100" width="200" height="60" rx="6" />
      <text class="t-sm t-mono t-b t-on-accent" x="580" y="122">Depo&lt;double&gt;</text>
      <text class="t-xs t-mono t-on-accent" x="580" y="145">OlusturulanSayisi = 0</text>

      <path class="l-dash" d="M140 160 L296 194" marker-end="url(#c307b-ah)" />
      <path class="l-dash" d="M360 160 V194" marker-end="url(#c307b-ah)" />

      <rect class="n-tip" x="250" y="198" width="220" height="40" rx="6" />
      <text class="t-sm t-mono t-on-tip" x="360" y="218">DepoSayaci.Toplam = 3</text>
      <text class="t-xs t-muted t-start" x="482" y="214">genel olmayan sınıf:</text>
      <text class="t-xs t-muted t-start" x="482" y="230">tek kopya</text>
    </svg>
  </DiagramFrame>
</template>
