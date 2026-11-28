<template>
  <DiagramFrame caption="Q-öğrenmenin koridoru. Robot 2 numaralı karede başlar; her adım −1, merdivene düşmek −10, şarj istasyonuna varmak +10 puandır. 200 bölümden sonra öğrenilen Q değerleri her karenin altında yazar: her karede Sağ eyleminin değeri daha yüksektir, yani ajan şarja doğru gitmeyi öğrenmiştir.">
    <svg viewBox="0 0 720 190" role="img" aria-labelledby="yzh14-title yzh14-desc">
      <title id="yzh14-title">Altı kareli koridorda öğrenilen Q değerleri</title>
      <desc id="yzh14-desc">Yan yana altı kare vardır. En soldaki merdiven, eksi 10 puanla bölümü bitirir; en sağdaki şarj istasyonu artı 10 puanla bitirir. Aradaki 1'den 4'e kadar numaralı karelerin her birinde sağa bakan bir ok ve altında Sol ile Sağ eylemlerinin Q değerleri yazar. Robot 2 numaralı karededir.</desc>
      <defs>
        <marker id="yzh14-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b" x="360" y="26">Öğrenilen Q değerleri (200 bölüm sonra)</text>
      <rect class="n-danger" x="60" y="50" width="100" height="70" />
      <rect class="n-plain" x="160" y="50" width="100" height="70" />
      <rect class="n-plain" x="260" y="50" width="100" height="70" />
      <rect class="n-plain" x="360" y="50" width="100" height="70" />
      <rect class="n-plain" x="460" y="50" width="100" height="70" />
      <rect class="n-tip" x="560" y="50" width="100" height="70" />
      <text class="t-sm t-b t-on-danger" x="110" y="76">merdiven</text>
      <text class="t-sm t-on-danger" x="110" y="98">−10, biter</text>
      <text class="t-sm t-b t-on-tip" x="610" y="76">şarj</text>
      <text class="t-sm t-on-tip" x="610" y="98">+10, biter</text>
      <text class="t-sm t-muted" x="210" y="68">1</text>
      <text class="t-xs t-muted" x="210" y="146">Sol: −7.5</text>
      <text class="t-xs t-b t-accent" x="210" y="164">Sağ: 4.58</text>
      <path class="l-accent" d="M192 102 H228" marker-end="url(#yzh14-ah-accent)" />
      <text class="t-sm t-muted" x="310" y="68">2</text>
      <text class="t-xs t-muted" x="310" y="146">Sol: 3.12</text>
      <text class="t-xs t-b t-accent" x="310" y="164">Sağ: 6.2</text>
      <path class="l-accent" d="M292 102 H328" marker-end="url(#yzh14-ah-accent)" />
      <text class="t-sm t-muted" x="410" y="68">3</text>
      <text class="t-xs t-muted" x="410" y="146">Sol: 4.58</text>
      <text class="t-xs t-b t-accent" x="410" y="164">Sağ: 8.0</text>
      <path class="l-accent" d="M392 102 H428" marker-end="url(#yzh14-ah-accent)" />
      <text class="t-sm t-muted" x="510" y="68">4</text>
      <text class="t-xs t-muted" x="510" y="146">Sol: 6.2</text>
      <text class="t-xs t-b t-accent" x="510" y="164">Sağ: 10.0</text>
      <path class="l-accent" d="M492 102 H528" marker-end="url(#yzh14-ah-accent)" />
      <circle class="dot-accent" cx="310" cy="84" r="7" />
    </svg>
  </DiagramFrame>
</template>
