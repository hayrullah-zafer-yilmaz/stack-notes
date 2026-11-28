<template>
  <DiagramFrame caption="Bir ortamı tanımlayan yedi boyut. Her boyutun solunda ajan için kolay uç, sağında zor uç durur. Boş daireler satrancın (saatsiz), dolu daireler otonom taksinin yerini gösterir: satranç çoğu boyutta kolay uçtadır, taksi ise neredeyse hepsinde zor uçta.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="yzg8-title yzg8-desc">
      <title id="yzg8-title">Ortam özelliklerinin yedi boyutu</title>
      <desc id="yzg8-desc">Yedi satır vardır: gözlemlenebilirlik, ajan sayısı, belirlenimcilik, bölümlülük, dinamiklik, süreklilik ve ortam bilgisi. Her satırda soldaki kutu kolay ucu, sağdaki kutu zor ucu adlandırır. Aradaki çizgi üzerinde satranç için boş, otonom taksi için dolu bir daire vardır.</desc>

      <text class="t-sm t-b t-tip" x="255" y="40">Kolay uç</text>
      <text class="t-sm t-b t-warn" x="620" y="40">Zor uç</text>

      <text class="t-sm t-b t-end" x="168" y="77">Gözlemlenebilirlik</text>
      <rect class="n-tip" x="180" y="64" width="150" height="26" rx="5" />
      <text class="t-xs t-on-tip" x="255" y="77">Tam gözlemlenebilir</text>
      <path class="l l-thin" d="M330 77 H540" />
      <rect class="n-warn" x="540" y="64" width="160" height="26" rx="5" />
      <text class="t-xs t-on-warn" x="620" y="77">Kısmi gözlemlenebilir</text>
      <circle class="dot" cx="355" cy="77" r="6" />
      <circle class="dot-accent" cx="515" cy="77" r="6" />

      <text class="t-sm t-b t-end" x="168" y="111">Ajan sayısı</text>
      <rect class="n-tip" x="180" y="98" width="150" height="26" rx="5" />
      <text class="t-xs t-on-tip" x="255" y="111">Tek ajanlı</text>
      <path class="l l-thin" d="M330 111 H540" />
      <rect class="n-warn" x="540" y="98" width="160" height="26" rx="5" />
      <text class="t-xs t-on-warn" x="620" y="111">Çok ajanlı</text>
      <circle class="dot" cx="495" cy="111" r="6" />
      <circle class="dot-accent" cx="515" cy="111" r="6" />

      <text class="t-sm t-b t-end" x="168" y="145">Belirlenimcilik</text>
      <rect class="n-tip" x="180" y="132" width="150" height="26" rx="5" />
      <text class="t-xs t-on-tip" x="255" y="145">Belirlenimci</text>
      <path class="l l-thin" d="M330 145 H540" />
      <rect class="n-warn" x="540" y="132" width="160" height="26" rx="5" />
      <text class="t-xs t-on-warn" x="620" y="145">Stokastik</text>
      <circle class="dot" cx="355" cy="145" r="6" />
      <circle class="dot-accent" cx="515" cy="145" r="6" />

      <text class="t-sm t-b t-end" x="168" y="179">Bölümlülük</text>
      <rect class="n-tip" x="180" y="166" width="150" height="26" rx="5" />
      <text class="t-xs t-on-tip" x="255" y="179">Bölümlü (episodik)</text>
      <path class="l l-thin" d="M330 179 H540" />
      <rect class="n-warn" x="540" y="166" width="160" height="26" rx="5" />
      <text class="t-xs t-on-warn" x="620" y="179">Sıralı</text>
      <circle class="dot" cx="495" cy="179" r="6" />
      <circle class="dot-accent" cx="515" cy="179" r="6" />

      <text class="t-sm t-b t-end" x="168" y="213">Dinamiklik</text>
      <rect class="n-tip" x="180" y="200" width="150" height="26" rx="5" />
      <text class="t-xs t-on-tip" x="255" y="213">Statik</text>
      <path class="l l-thin" d="M330 213 H540" />
      <rect class="n-warn" x="540" y="200" width="160" height="26" rx="5" />
      <text class="t-xs t-on-warn" x="620" y="213">Dinamik</text>
      <circle class="dot" cx="355" cy="213" r="6" />
      <circle class="dot-accent" cx="515" cy="213" r="6" />

      <text class="t-sm t-b t-end" x="168" y="247">Süreklilik</text>
      <rect class="n-tip" x="180" y="234" width="150" height="26" rx="5" />
      <text class="t-xs t-on-tip" x="255" y="247">Ayrık</text>
      <path class="l l-thin" d="M330 247 H540" />
      <rect class="n-warn" x="540" y="234" width="160" height="26" rx="5" />
      <text class="t-xs t-on-warn" x="620" y="247">Sürekli</text>
      <circle class="dot" cx="355" cy="247" r="6" />
      <circle class="dot-accent" cx="515" cy="247" r="6" />

      <text class="t-sm t-b t-end" x="168" y="281">Ortam bilgisi</text>
      <rect class="n-tip" x="180" y="268" width="150" height="26" rx="5" />
      <text class="t-xs t-on-tip" x="255" y="281">Bilinen</text>
      <path class="l l-thin" d="M330 281 H540" />
      <rect class="n-warn" x="540" y="268" width="160" height="26" rx="5" />
      <text class="t-xs t-on-warn" x="620" y="281">Bilinmeyen</text>
      <circle class="dot" cx="355" cy="281" r="6" />
      <circle class="dot-accent" cx="375" cy="281" r="6" />

      <circle class="dot" cx="250" cy="314" r="6" />
      <text class="t-xs t-start" x="262" y="314">satranç (saatsiz)</text>
      <circle class="dot-accent" cx="420" cy="314" r="6" />
      <text class="t-xs t-start" x="432" y="314">otonom taksi</text>
    </svg>
  </DiagramFrame>
</template>
