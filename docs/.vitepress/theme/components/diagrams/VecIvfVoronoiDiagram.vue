<template>
  <DiagramFrame caption="IVF indeksinin iki boyutlu bir resmi. k-ortalamalar dokuz merkez (kareler) bulur ve düzlemi dokuz hücreye böler: her nokta en yakın merkezin hücresine düşer. Sorgu geldiğinde önce dokuz merkeze olan uzaklık hesaplanır. nprobe = 1 ise yalnızca vurgulu hücre, nprobe = 3 ise mavi hücreler de taranır. Burada sorgunun gerçek en yakın komşusu komşu hücrededir: nprobe = 1 onu kaçırır.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="vcg3-title vcg3-desc">
      <title id="vcg3-title">IVF: Voronoi hücreleri, merkezler ve nprobe</title>
      <desc id="vcg3-desc">Dikdörtgen bir alan dokuz çokgen hücreye bölünmüş, her hücrenin ortasına yakın bir kare merkez var. Noktalar hücrelere dağılmış. Sorgu noktasının bulunduğu hücre koyu renkli, en yakın iki komşu hücre mavi. Sorgunun gerçek en yakın komşusu mavi hücrelerden birinde, sınırın hemen ötesinde.</desc>
      <path class="n-accent" d="M175 188 L164 125 L258 84 L302 147 L286 199 L265 215 Z" />
      <path class="n-info" d="M256 290 L138 290 L133 234 L175 188 L265 215 Z" />
      <path class="n-info" d="M410 265 L410 290 L256 290 L265 215 L286 199 Z" />
      <path class="n" d="M410 117 L410 265 L286 199 L302 147 Z" />
      <path class="n" d="M266 30 L410 30 L410 117 L302 147 L258 84 Z" />
      <path class="n" d="M130 30 L266 30 L258 84 L164 125 L141 108 Z" />
      <path class="n" d="M30 188 L30 143 L141 108 L164 125 L175 188 L133 234 Z" />
      <path class="n" d="M138 290 L30 290 L30 188 L133 234 Z" />
      <path class="n" d="M30 30 L130 30 L141 108 L30 143 Z" />
      <circle class="dot" cx="126" cy="171" r="2.5" />
      <circle class="dot" cx="173" cy="185" r="2.5" />
      <circle class="dot" cx="265" cy="56" r="2.5" />
      <circle class="dot" cx="45" cy="241" r="2.5" />
      <circle class="dot" cx="133" cy="96" r="2.5" />
      <circle class="dot" cx="398" cy="153" r="2.5" />
      <circle class="dot" cx="341" cy="154" r="2.5" />
      <circle class="dot" cx="270" cy="76" r="2.5" />
      <circle class="dot" cx="269" cy="248" r="2.5" />
      <circle class="dot" cx="228" cy="218" r="2.5" />
      <circle class="dot" cx="282" cy="55" r="2.5" />
      <circle class="dot" cx="313" cy="182" r="2.5" />
      <circle class="dot" cx="148" cy="47" r="2.5" />
      <circle class="dot" cx="352" cy="153" r="2.5" />
      <circle class="dot" cx="299" cy="251" r="2.5" />
      <circle class="dot" cx="297" cy="261" r="2.5" />
      <circle class="dot" cx="182" cy="232" r="2.5" />
      <circle class="dot" cx="200" cy="265" r="2.5" />
      <circle class="dot" cx="356" cy="63" r="2.5" />
      <circle class="dot" cx="89" cy="92" r="2.5" />
      <circle class="dot" cx="388" cy="145" r="2.5" />
      <circle class="dot" cx="266" cy="112" r="2.5" />
      <circle class="dot" cx="223" cy="133" r="2.5" />
      <circle class="dot" cx="166" cy="180" r="2.5" />
      <circle class="dot" cx="250" cy="257" r="2.5" />
      <circle class="dot" cx="286" cy="263" r="2.5" />
      <circle class="dot" cx="348" cy="278" r="2.5" />
      <circle class="dot" cx="282" cy="79" r="2.5" />
      <circle class="dot" cx="350" cy="272" r="2.5" />
      <circle class="dot" cx="366" cy="177" r="2.5" />
      <circle class="dot" cx="297" cy="91" r="2.5" />
      <circle class="dot" cx="339" cy="178" r="2.5" />
      <circle class="dot" cx="143" cy="55" r="2.5" />
      <circle class="dot" cx="347" cy="278" r="2.5" />
      <circle class="dot" cx="72" cy="232" r="2.5" />
      <circle class="dot" cx="188" cy="76" r="2.5" />
      <circle class="dot" cx="146" cy="225" r="2.5" />
      <circle class="dot" cx="354" cy="51" r="2.5" />
      <circle class="dot" cx="261" cy="51" r="2.5" />
      <circle class="dot" cx="299" cy="119" r="2.5" />
      <circle class="dot" cx="357" cy="275" r="2.5" />
      <circle class="dot" cx="222" cy="280" r="2.5" />
      <circle class="dot" cx="151" cy="58" r="2.5" />
      <circle class="dot" cx="256" cy="48" r="2.5" />
      <circle class="dot" cx="111" cy="138" r="2.5" />
      <circle class="dot" cx="260" cy="77" r="2.5" />
      <circle class="dot" cx="55" cy="248" r="2.5" />
      <circle class="dot" cx="153" cy="270" r="2.5" />
      <rect class="n-tip" x="75" y="70" width="10" height="10" />
      <rect class="n-tip" x="185" y="55" width="10" height="10" />
      <rect class="n-tip" x="325" y="75" width="10" height="10" />
      <rect class="n-tip" x="105" y="165" width="10" height="10" />
      <rect class="n-tip" x="225" y="145" width="10" height="10" />
      <rect class="n-tip" x="355" y="185" width="10" height="10" />
      <rect class="n-tip" x="65" y="255" width="10" height="10" />
      <rect class="n-tip" x="195" y="245" width="10" height="10" />
      <rect class="n-tip" x="315" y="260" width="10" height="10" />
      <path class="l-warn l-dash" d="M262 196 L228 218" />
      <circle class="l-warn" cx="228" cy="218" r="7" />
      <circle class="dot-accent" cx="262" cy="196" r="5" />
      <text class="t-xs t-b t-start" x="270" y="190">sorgu</text>
      <text class="t-xs t-b t-end t-warn" x="220" y="206">gerçek en yakın</text>

      <rect class="n-tip" x="446" y="40" width="12" height="12" />
      <text class="t-sm t-start" x="468" y="46">merkez (k-ortalamalar)</text>
      <circle class="dot" cx="452" cy="74" r="3" />
      <text class="t-sm t-start" x="468" y="74">veritabanındaki vektör</text>
      <rect class="n-accent" x="444" y="96" width="16" height="16" />
      <text class="t-sm t-start" x="468" y="104">nprobe = 1: taranan hücre</text>
      <rect class="n-info" x="444" y="124" width="16" height="16" />
      <text class="t-sm t-start" x="468" y="132">nprobe = 3: eklenen hücreler</text>

      <rect class="n" x="440" y="164" width="260" height="122" rx="6" />
      <text class="t-sm t-b t-start" x="456" y="184">nlist = 9, 48 vektör</text>
      <text class="t-xs t-start" x="456" y="208">nprobe = 1: 9 merkez + 2 vektör</text>
      <text class="t-xs t-start t-warn" x="456" y="226">gerçek en yakın komşu kaçırılır</text>
      <text class="t-xs t-start" x="456" y="250">nprobe = 3: 9 merkez + 17 vektör</text>
      <text class="t-xs t-start t-tip" x="456" y="268">gerçek en yakın komşu bulunur</text>
    </svg>
  </DiagramFrame>
</template>
