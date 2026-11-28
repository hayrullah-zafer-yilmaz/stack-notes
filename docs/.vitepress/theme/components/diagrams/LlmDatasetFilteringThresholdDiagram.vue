<template>
  <DiagramFrame caption="Model tabanlı kalite filtresinin mantığı: bir sınıflandırıcı her belgeye 0 ile 5 arasında bir puan verir, eşiğin altında kalanlar atılır. Puanlar bu sayfadaki Python örneğinden alınmış uydurma değerlerdir. FineWeb-Edu'da eşik 3 olarak seçilmiştir.">
    <svg viewBox="0 0 720 380" role="img" aria-labelledby="lmn4-title lmn4-desc">
      <title id="lmn4-title">Kalite puanı ve eşik</title>
      <desc id="lmn4-desc">On belge için yatay puan çubukları, büyükten küçüğe: fotosentez anlatımı 4,6, kesirler dersi 4,1, tarih özeti 3,4, haber analizi 3,1, tarif 2,7, spor haberi 2,2, ürün yorumu 1,8, şiir 1,5, forum sohbeti 1,1, reklam 0,4. Puanı 3'te kesikli bir eşik çizgisi vardır; eşiğin sağına uzanan dört belge kalır, altı belge atılır.</desc>

      <text class="t-sm t-end" x="168" y="66">fotosentez anlatımı</text>
      <rect class="n-tip" x="180" y="56" width="368" height="20" rx="2" />
      <text class="t-xs t-tip t-start" x="554" y="66">4,6</text>
      <text class="t-sm t-end" x="168" y="94">kesirler dersi</text>
      <rect class="n-tip" x="180" y="84" width="328" height="20" rx="2" />
      <text class="t-xs t-tip t-start" x="514" y="94">4,1</text>
      <text class="t-sm t-end" x="168" y="122">tarih özeti</text>
      <rect class="n-tip" x="180" y="112" width="272" height="20" rx="2" />
      <text class="t-xs t-tip t-start" x="458" y="122">3,4</text>
      <text class="t-sm t-end" x="168" y="150">haber analizi</text>
      <rect class="n-tip" x="180" y="140" width="248" height="20" rx="2" />
      <text class="t-xs t-tip t-start" x="434" y="150">3,1</text>
      <text class="t-sm t-end" x="168" y="178">tarif</text>
      <rect class="n" x="180" y="168" width="216" height="20" rx="2" />
      <text class="t-xs t-muted t-end" x="388" y="178">2,7</text>
      <text class="t-sm t-end" x="168" y="206">spor haberi</text>
      <rect class="n" x="180" y="196" width="176" height="20" rx="2" />
      <text class="t-xs t-muted t-start" x="362" y="206">2,2</text>
      <text class="t-sm t-end" x="168" y="234">ürün yorumu</text>
      <rect class="n" x="180" y="224" width="144" height="20" rx="2" />
      <text class="t-xs t-muted t-start" x="330" y="234">1,8</text>
      <text class="t-sm t-end" x="168" y="262">şiir</text>
      <rect class="n" x="180" y="252" width="120" height="20" rx="2" />
      <text class="t-xs t-muted t-start" x="306" y="262">1,5</text>
      <text class="t-sm t-end" x="168" y="290">forum sohbeti</text>
      <rect class="n" x="180" y="280" width="88" height="20" rx="2" />
      <text class="t-xs t-muted t-start" x="274" y="290">1,1</text>
      <text class="t-sm t-end" x="168" y="318">reklam</text>
      <rect class="n" x="180" y="308" width="32" height="20" rx="2" />
      <text class="t-xs t-muted t-start" x="218" y="318">0,4</text>

      <path class="l-axis" d="M180 344 H580" />
      <path class="l l-thin" d="M180 344 V350 M260 344 V350 M340 344 V350 M420 344 V350 M500 344 V350 M580 344 V350" />
      <text class="t-xs t-muted" x="180" y="362">0</text>
      <text class="t-xs t-muted" x="260" y="362">1</text>
      <text class="t-xs t-muted" x="340" y="362">2</text>
      <text class="t-xs t-muted" x="420" y="362">3</text>
      <text class="t-xs t-muted" x="500" y="362">4</text>
      <text class="t-xs t-muted" x="580" y="362">5</text>

      <path class="l-warn l-dash" d="M420 40 V344" />
      <text class="t-sm t-b t-warn" x="420" y="28">eşik = 3</text>

      <rect class="n-tip" x="610" y="60" width="14" height="14" rx="2" />
      <text class="t-sm t-start" x="632" y="67">kalır</text>
      <rect class="n" x="610" y="86" width="14" height="14" rx="2" />
      <text class="t-sm t-start" x="632" y="93">atılır</text>
    </svg>
  </DiagramFrame>
</template>
