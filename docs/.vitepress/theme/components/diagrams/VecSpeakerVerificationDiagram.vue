<template>
  <DiagramFrame caption="Kosinüs benzerliği iki vektör arasındaki açıya baktığı için, bir benzerlik eşiği şablonun çevresinde bir koni çizer. Koninin içine düşen kayıtlar kabul edilir. Eşiği yükseltmek koniyi daraltır: başkalarının içeri girmesi zorlaşır, ama asıl kişinin biraz farklı kayıtları da dışarıda kalmaya başlar.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="vcb4-title vcb4-desc">
      <title id="vcb4-title">Konuşmacı doğrulamada şablon ve eşik konisi</title>
      <desc id="vcb4-desc">Sol altta bir başlangıç noktası. Ondan çıkan kalın bir ok Ayşe'nin şablonudur. Okun iki yanında kesikli iki çizgi eşik konisini çizer. Ayşe'nin üç kaydı koninin içinde dolu noktalardır. Mehmet'in iki kaydı koninin solunda, Zeynep'in iki kaydı sağ altında, boş noktalar olarak koninin dışındadır. Sağda eşiği yükseltmenin ve düşürmenin etkisi yazılıdır.</desc>
      <defs>
        <marker id="vcb4-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <path class="l-axis" d="M80 250 H400" />
      <path class="l-axis" d="M80 250 V20" />
      <path class="l-warn l-dash" d="M80 250 L327 140" />
      <path class="l-warn l-dash" d="M80 250 L214 51" />
      <path class="l-accent" d="M80 250 L233 121" marker-end="url(#vcb4-ah)" />
      <text class="t-xs t-accent t-start" x="243" y="117">Ayşe'nin şablonu</text>
      <text class="t-xs t-warn t-start" x="333" y="140">eşik sınırı</text>

      <circle class="dot-accent" cx="235" cy="149" r="5" />
      <circle class="dot-accent" cx="235" cy="101" r="5" />
      <circle class="dot-accent" cx="194" cy="124" r="5" />
      <circle class="dot" cx="145" cy="71" r="5" />
      <circle class="dot" cx="111" cy="103" r="5" />
      <circle class="dot" cx="276" cy="208" r="5" />
      <circle class="dot" cx="240" cy="239" r="5" />
      <text class="t-xs t-start" x="155" y="71">Mehmet</text>
      <text class="t-xs t-start" x="121" y="103">Mehmet</text>
      <text class="t-xs t-start" x="286" y="208">Zeynep</text>
      <text class="t-xs t-start" x="250" y="253">Zeynep</text>

      <circle class="dot-accent" cx="436" cy="40" r="5" />
      <text class="t-xs t-start" x="448" y="40">Ayşe'nin kayıtları: konide, kabul</text>
      <circle class="dot" cx="436" cy="64" r="5" />
      <text class="t-xs t-start" x="448" y="64">başkalarının kayıtları: dışarıda, ret</text>

      <rect class="n-warn" x="428" y="96" width="272" height="68" rx="6" />
      <text class="t-sm t-b t-on-warn" x="564" y="116">eşik yükselir, koni daralır</text>
      <text class="t-xs t-on-warn" x="564" y="136">yanlış kabul azalır</text>
      <text class="t-xs t-on-warn" x="564" y="152">yanlış ret artar</text>
      <rect class="n-info" x="428" y="180" width="272" height="68" rx="6" />
      <text class="t-sm t-b t-on-info" x="564" y="200">eşik düşer, koni genişler</text>
      <text class="t-xs t-on-info" x="564" y="220">yanlış ret azalır</text>
      <text class="t-xs t-on-info" x="564" y="236">yanlış kabul artar</text>
    </svg>
  </DiagramFrame>
</template>
