<template>
  <DiagramFrame caption="Sayfadaki Python örneğinin ürettiği sentetik kayıp verisi (tohum 42). İnce çizgi her adımın ham kaybı, kalın çizgi son 20 adımın ortalamasıdır. Ortalama gürültüyü bastırır ama gerçek değişimin biraz gerisinden gelir. 140. adımda yapay olarak eklenen sıçrama, son 20 adımın ortalamasından 4 standart sapmadan fazla yukarıda kaldığı altı adım boyunca işaretlenir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="lmq4-title lmq4-desc">
      <title id="lmq4-title">Ham kayıp, hareketli ortalama ve sıçrama uyarıları</title>
      <desc id="lmq4-desc">Yatay eksen 0'dan 199'a eğitim adımı, dikey eksen 2 ile 10 arasında kayıptır. Ham kayıp yaklaşık 10,4'ten başlayıp hızla iner ve 2,2 civarında gürültülü biçimde yatay seyreder. Hareketli ortalama aynı yolu daha düzgün ve biraz gecikmeli izler. 140. adımda ham kayıp yaklaşık 3,8'e fırlar ve birkaç adımda geri iner; bu altı adım işaretlenmiştir.</desc>

      <path class="l-axis" d="M60 30 V260 H680" />
      <text class="t-xs t-muted t-end" x="52" y="260">2</text>
      <text class="t-xs t-muted t-end" x="52" y="211">4</text>
      <text class="t-xs t-muted t-end" x="52" y="162">6</text>
      <text class="t-xs t-muted t-end" x="52" y="113">8</text>
      <text class="t-xs t-muted t-end" x="52" y="64">10</text>
      <text class="t-xs t-muted" x="70" y="274">0</text>
      <text class="t-xs t-muted" x="220" y="274">50</text>
      <text class="t-xs t-muted" x="370" y="274">100</text>
      <text class="t-xs t-muted" x="520" y="274">150</text>
      <text class="t-xs t-muted" x="667" y="274">199</text>
      <text class="t-xs t-muted t-end" x="680" y="292">eğitim adımı</text>
      <text class="t-xs t-muted t-start" x="66" y="24">kayıp</text>
      <path class="l l-thin" d="M70 54.9 L73 62.8 L76 70.2 L79 76.3 L82 84.5 L85 93.2 L88 96.9 L91 104.0 L94 109.9 L97 115.1 L100 120.4 L103 124.3 L106 130.1 L109 135.8 L112 141.7 L115 146.6 L118 149.1 L121 151.6 L124 157.5 L127 161.5 L130 164.3 L133 170.7 L136 172.4 L139 174.5 L142 177.1 L145 181.7 L148 183.7 L151 186.7 L154 188.6 L157 193.9 L160 193.9 L163 199.3 L166 203.2 L169 202.5 L172 205.0 L175 204.4 L178 206.6 L181 211.3 L184 210.0 L187 214.5 L190 214.8 L193 216.7 L196 217.6 L199 218.0 L202 219.7 L205 221.5 L208 222.3 L211 223.8 L214 226.6 L217 227.9 L220 228.7 L223 228.3 L226 230.4 L229 227.6 L232 233.2 L235 234.5 L238 232.6 L241 232.5 L244 234.7 L247 235.0 L250 234.8 L253 237.8 L256 240.4 L259 239.8 L262 238.2 L265 242.3 L268 240.8 L271 241.0 L274 242.4 L277 241.4 L280 242.1 L283 240.0 L286 242.9 L289 245.2 L292 245.5 L295 246.4 L298 244.1 L301 246.7 L304 246.4 L307 245.5 L310 248.0 L313 247.7 L316 250.3 L319 249.5 L322 249.0 L325 247.8 L328 246.9 L331 249.0 L334 248.8 L337 249.2 L340 248.0 L343 248.5 L346 249.7 L349 251.7 L352 249.1 L355 250.1 L358 249.0 L361 251.0 L364 248.3 L367 251.8 L370 249.1 L373 251.4 L376 252.5 L379 253.5 L382 252.2 L385 250.0 L388 251.0 L391 251.3 L394 255.9 L397 251.5 L400 251.8 L403 253.6 L406 253.8 L409 252.9 L412 250.5 L415 254.6 L418 253.8 L421 251.3 L424 254.0 L427 253.9 L430 253.3 L433 255.3 L436 253.3 L439 255.4 L442 252.4 L445 253.8 L448 250.5 L451 253.5 L454 251.9 L457 255.9 L460 254.2 L463 253.6 L466 251.5 L469 256.6 L472 252.7 L475 253.3 L478 252.0 L481 253.2 L484 254.2 L487 255.1 L490 217.1 L493 226.1 L496 234.6 L499 237.1 L502 245.1 L505 246.6 L508 251.5 L511 251.3 L514 251.5 L517 251.4 L520 251.1 L523 253.7 L526 255.6 L529 253.5 L532 253.6 L535 253.7 L538 255.6 L541 252.9 L544 254.5 L547 253.7 L550 252.9 L553 253.9 L556 254.4 L559 251.6 L562 254.5 L565 255.3 L568 254.7 L571 252.7 L574 254.7 L577 254.1 L580 253.1 L583 255.6 L586 257.4 L589 254.5 L592 254.6 L595 255.8 L598 253.7 L601 254.1 L604 256.4 L607 254.2 L610 255.2 L613 257.1 L616 254.3 L619 255.0 L622 256.1 L625 254.2 L628 254.3 L631 255.8 L634 254.4 L637 253.5 L640 256.1 L643 254.5 L646 255.0 L649 251.7 L652 257.8 L655 254.0 L658 255.5 L661 255.2 L664 252.2 L667 255.1" />
      <path class="l-accent" d="M70 54.9 L73 58.8 L76 62.6 L79 66.1 L82 69.7 L85 73.6 L88 77.0 L91 80.4 L94 83.6 L97 86.8 L100 89.8 L103 92.7 L106 95.6 L109 98.5 L112 101.3 L115 104.2 L118 106.8 L121 109.3 L124 111.8 L127 114.3 L130 119.8 L133 125.2 L136 130.3 L139 135.2 L142 139.8 L145 144.3 L148 148.6 L151 152.7 L154 156.7 L157 160.6 L160 164.3 L163 168.0 L166 171.7 L169 175.0 L172 178.2 L175 181.1 L178 184.0 L181 186.9 L184 189.6 L187 192.2 L190 194.7 L193 197.0 L196 199.3 L199 201.5 L202 203.6 L205 205.6 L208 207.5 L211 209.4 L214 211.3 L217 213.0 L220 214.7 L223 216.2 L226 217.5 L229 218.8 L232 220.2 L235 221.7 L238 223.0 L241 224.1 L244 225.3 L247 226.3 L250 227.3 L253 228.4 L256 229.5 L259 230.6 L262 231.5 L265 232.6 L268 233.5 L271 234.4 L274 235.1 L277 235.8 L280 236.5 L283 237.1 L286 237.7 L289 238.6 L292 239.2 L295 239.8 L298 240.4 L301 241.1 L304 241.7 L307 242.2 L310 242.8 L313 243.3 L316 243.8 L319 244.3 L322 244.9 L325 245.1 L328 245.4 L331 245.8 L334 246.2 L337 246.5 L340 246.8 L343 247.3 L346 247.6 L349 247.9 L352 248.1 L355 248.3 L358 248.5 L361 248.8 L364 248.9 L367 249.2 L370 249.2 L373 249.4 L376 249.5 L379 249.7 L382 249.9 L385 250.0 L388 250.2 L391 250.3 L394 250.7 L397 250.8 L400 251.0 L403 251.2 L406 251.4 L409 251.5 L412 251.6 L415 251.8 L418 252.0 L421 252.0 L424 252.3 L427 252.4 L430 252.6 L433 252.8 L436 252.9 L439 253.0 L442 253.0 L445 253.2 L448 253.1 L451 253.3 L454 253.1 L457 253.3 L460 253.4 L463 253.4 L466 253.3 L469 253.5 L472 253.6 L475 253.5 L478 253.4 L481 253.5 L484 253.5 L487 253.6 L490 251.8 L493 250.3 L496 249.4 L499 248.5 L502 248.1 L505 247.7 L508 247.8 L511 247.7 L514 247.7 L517 247.4 L520 247.3 L523 247.3 L526 247.5 L529 247.3 L532 247.4 L535 247.4 L538 247.6 L541 247.6 L544 247.6 L547 247.5 L550 249.3 L553 250.7 L556 251.7 L559 252.4 L562 252.9 L565 253.3 L568 253.5 L571 253.5 L574 253.7 L577 253.8 L580 253.9 L583 254.0 L586 254.1 L589 254.2 L592 254.2 L595 254.3 L598 254.2 L601 254.3 L604 254.4 L607 254.4 L610 254.5 L613 254.7 L616 254.7 L619 254.9 L622 254.9 L625 254.9 L628 254.9 L631 255.0 L634 255.0 L637 255.0 L640 255.1 L643 255.1 L646 254.9 L649 254.8 L652 255.0 L655 254.9 L658 255.0 L661 255.0 L664 254.8 L667 254.9" />
      <circle class="n-danger" cx="490" cy="217.1" r="3.5" />
      <circle class="n-danger" cx="493" cy="226.1" r="3.5" />
      <circle class="n-danger" cx="496" cy="234.6" r="3.5" />
      <circle class="n-danger" cx="499" cy="237.1" r="3.5" />
      <circle class="n-danger" cx="502" cy="245.1" r="3.5" />
      <circle class="n-danger" cx="505" cy="246.6" r="3.5" />
      <text class="t-sm t-b t-danger t-start" x="506" y="200">uyarı: adım 140–145</text>
      <path class="l l-thin" d="M410 58 H440" />
      <text class="t-xs t-start" x="448" y="58">ham kayıp (her adım)</text>
      <path class="l-accent" d="M410 80 H440" />
      <text class="t-xs t-start" x="448" y="80">20 adımlık hareketli ortalama</text>
      <circle class="n-danger" cx="425" cy="102" r="3.5" />
      <text class="t-xs t-start" x="448" y="102">sıçrama uyarısı (ortalama + 4 sapma)</text>
    </svg>
  </DiagramFrame>
</template>
