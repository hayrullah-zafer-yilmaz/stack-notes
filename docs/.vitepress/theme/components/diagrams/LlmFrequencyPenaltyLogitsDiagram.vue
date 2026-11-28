<template>
  <DiagramFrame caption="Sıklık cezası (α = 0,3) her token'ın logitinden, o token'ın geçmişte kaç kez geçtiğiyle orantılı bir miktar çıkarır. İki kez geçen çok 0,6 kaybeder, üç kez geçen kahve 0,9 kaybeder. Hiç geçmemiş de ve ama değişmez. Pozitif ve negatif logitler aynı biçimde aşağı kayar; işaret sorunu yoktur.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="lmh4-title lmh4-desc">
      <title id="lmh4-title">Sıklık cezasından önce ve sonra logitler</title>
      <desc id="lmh4-desc">Altı token için yan yana iki çubuk vardır. çok 3,2'den 2,6'ya, güzel 1,4'ten 1,1'e, sıcak 1,0'dan 0,7'ye, kahve −0,6'dan −1,5'e iner. de 2,7 ve ama 0,4 değişmez. kahve'nin çubukları sıfır çizgisinin altına uzanır.</desc>

      <rect class="n" x="430" y="14" width="14" height="14" rx="2" />
      <text class="t-sm t-start" x="450" y="21">cezadan önce</text>
      <rect class="n-accent" x="560" y="14" width="14" height="14" rx="2" />
      <text class="t-sm t-start" x="580" y="21">cezadan sonra</text>
      <text class="t-sm t-muted t-start" x="20" y="21">logit</text>

      <rect class="n" x="99" y="60" width="34" height="144" />
      <rect class="n-accent" x="139" y="87" width="34" height="117" />
      <text class="t-xs" x="116" y="51">3,2</text>
      <text class="t-xs t-accent t-b" x="156" y="78">2,6</text>

      <rect class="n" x="202" y="82.5" width="34" height="121.5" />
      <rect class="n-accent" x="242" y="82.5" width="34" height="121.5" />
      <text class="t-xs" x="219" y="73.5">2,7</text>
      <text class="t-xs t-accent t-b" x="259" y="73.5">2,7</text>

      <rect class="n" x="305" y="141" width="34" height="63" />
      <rect class="n-accent" x="345" y="154.5" width="34" height="49.5" />
      <text class="t-xs" x="322" y="132">1,4</text>
      <text class="t-xs t-accent t-b" x="362" y="145.5">1,1</text>

      <rect class="n" x="408" y="159" width="34" height="45" />
      <rect class="n-accent" x="448" y="172.5" width="34" height="31.5" />
      <text class="t-xs" x="425" y="150">1,0</text>
      <text class="t-xs t-accent t-b" x="465" y="163.5">0,7</text>

      <rect class="n" x="511" y="186" width="34" height="18" />
      <rect class="n-accent" x="551" y="186" width="34" height="18" />
      <text class="t-xs" x="528" y="177">0,4</text>
      <text class="t-xs t-accent t-b" x="568" y="177">0,4</text>

      <rect class="n" x="614" y="204" width="34" height="27" />
      <rect class="n-accent" x="654" y="204" width="34" height="67.5" />
      <text class="t-xs" x="631" y="241">−0,6</text>
      <text class="t-xs t-accent t-b" x="671" y="282">−1,5</text>

      <path class="l-axis" d="M88 204 H700" />
      <text class="t-xs t-muted t-end" x="82" y="204">0</text>

      <text class="t-b" x="136" y="298">çok</text>
      <text class="t-xs t-warn" x="136" y="316">c = 2 → −0,6</text>
      <text class="t-b" x="239" y="298">de</text>
      <text class="t-xs t-tip" x="239" y="316">c = 0</text>
      <text class="t-b" x="342" y="298">güzel</text>
      <text class="t-xs t-warn" x="342" y="316">c = 1 → −0,3</text>
      <text class="t-b" x="445" y="298">sıcak</text>
      <text class="t-xs t-warn" x="445" y="316">c = 1 → −0,3</text>
      <text class="t-b" x="548" y="298">ama</text>
      <text class="t-xs t-tip" x="548" y="316">c = 0</text>
      <text class="t-b" x="651" y="298">kahve</text>
      <text class="t-xs t-warn" x="651" y="316">c = 3 → −0,9</text>
    </svg>
  </DiagramFrame>
</template>
