<template>
  <DiagramFrame caption="Yaklaşık arama yöntemlerinin beş büyük ailesi ve her birinin her vektöre bakmamak için kullandığı fikir. Gerçek sistemler bu aileleri çoğu zaman birleştirir: örneğin IVF-PQ, kümeleme ile aranacak bölgeyi daraltır ve vektörleri nicemleme ile sıkıştırır.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="vcd8-title vcd8-desc">
      <title id="vcd8-title">Yaklaşık en yakın komşu yöntem aileleri</title>
      <desc id="vcd8-desc">Beş kart yan yana. Grafik tabanlı: noktalar arasında bağlantılar ve sorguya doğru vurgulu bir yol; örnek HNSW. Kümeleme: üç küme, yalnızca biri vurgulu; örnek IVF. Karma: iki çizginin dört bölgeye ayırdığı düzlem, bir bölge vurgulu; örnek LSH. Nicemleme: ondalıklı sayılar kısa tamsayı kodlarına dönüşüyor; örnek skaler, ikili ve çarpım nicemleme. Ağaç: küçük bir ikili ağaç, bir dal vurgulu; örnek k-d ağacı.</desc>
      <defs>
        <marker id="vcd8-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="14" width="128" height="246" rx="8" />
      <text class="t-sm t-b" x="84" y="36">Grafik</text>
      <path class="l l-thin" d="M40 120 L70 80 L110 95 L130 140 L90 150 L40 120 M70 80 L90 150 M110 95 L90 150" />
      <path class="l-accent" d="M40 120 L70 80 L108 94" marker-end="url(#vcd8-ah)" />
      <circle class="dot" cx="40" cy="120" r="4" />
      <circle class="dot" cx="70" cy="80" r="4" />
      <circle class="dot" cx="130" cy="140" r="4" />
      <circle class="dot" cx="90" cy="150" r="4" />
      <circle class="dot-accent" cx="110" cy="95" r="5" />
      <text class="t-xs" x="84" y="186">komşuluk grafiğinde</text>
      <text class="t-xs" x="84" y="202">sorguya doğru yürü</text>
      <text class="t-xs t-b t-accent" x="84" y="238">HNSW</text>

      <rect class="n" x="158" y="14" width="128" height="246" rx="8" />
      <text class="t-sm t-b" x="222" y="36">Kümeleme</text>
      <circle class="n-ghost" cx="192" cy="95" r="24" />
      <circle class="n-accent" cx="252" cy="100" r="24" />
      <circle class="n-ghost" cx="220" cy="145" r="22" />
      <circle class="dot" cx="185" cy="88" r="3" />
      <circle class="dot" cx="198" cy="104" r="3" />
      <circle class="dot-accent" cx="246" cy="92" r="3" />
      <circle class="dot-accent" cx="260" cy="108" r="3" />
      <circle class="dot" cx="214" cy="140" r="3" />
      <circle class="dot" cx="228" cy="152" r="3" />
      <text class="t-xs" x="222" y="186">yalnızca en yakın</text>
      <text class="t-xs" x="222" y="202">birkaç kümeye bak</text>
      <text class="t-xs t-b t-accent" x="222" y="238">IVF</text>

      <rect class="n" x="296" y="14" width="128" height="246" rx="8" />
      <text class="t-sm t-b" x="360" y="36">Karma</text>
      <path class="n-accent" d="M360 115 L410 70 L410 115 Z" />
      <path class="l" d="M310 160 L410 70" />
      <path class="l" d="M310 115 H410" />
      <circle class="dot" cx="330" cy="90" r="3" />
      <circle class="dot" cx="345" cy="140" r="3" />
      <circle class="dot-accent" cx="395" cy="100" r="3" />
      <circle class="dot-accent" cx="400" cy="88" r="3" />
      <circle class="dot" cx="385" cy="140" r="3" />
      <text class="t-xs" x="360" y="186">yalnızca sorgunun</text>
      <text class="t-xs" x="360" y="202">kovasına bak</text>
      <text class="t-xs t-b t-accent" x="360" y="238">LSH</text>

      <rect class="n" x="434" y="14" width="128" height="246" rx="8" />
      <text class="t-sm t-b" x="498" y="36">Nicemleme</text>
      <rect class="n-plain" x="440" y="68" width="116" height="26" rx="4" />
      <text class="t-xs t-mono" x="498" y="81">0,12 −0,53 0,88</text>
      <path class="l-accent" d="M498 96 V118" marker-end="url(#vcd8-ah)" />
      <rect class="n-accent" x="458" y="124" width="80" height="26" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="498" y="137">143 60 240</text>
      <text class="t-xs" x="498" y="186">kısa kodlarla</text>
      <text class="t-xs" x="498" y="202">ucuz uzaklık hesabı</text>
      <text class="t-xs t-b t-accent" x="498" y="238">SQ, ikili, PQ</text>

      <rect class="n" x="572" y="14" width="128" height="246" rx="8" />
      <text class="t-sm t-b" x="636" y="36">Ağaç</text>
      <path class="l l-thin" d="M636 70 L606 110 M606 110 L591 150 M606 110 L621 150 M666 110 L651 150 M666 110 L681 150" />
      <path class="l-accent" d="M636 70 L666 110 L681 148" />
      <circle class="dot-accent" cx="636" cy="70" r="5" />
      <circle class="dot" cx="606" cy="110" r="5" />
      <circle class="dot-accent" cx="666" cy="110" r="5" />
      <circle class="dot" cx="591" cy="150" r="4" />
      <circle class="dot" cx="621" cy="150" r="4" />
      <circle class="dot" cx="651" cy="150" r="4" />
      <circle class="dot-accent" cx="681" cy="150" r="4" />
      <text class="t-xs" x="636" y="186">yalnızca umut veren</text>
      <text class="t-xs" x="636" y="202">dallara in</text>
      <text class="t-xs t-b t-accent" x="636" y="238">k-d ağacı</text>
    </svg>
  </DiagramFrame>
</template>
