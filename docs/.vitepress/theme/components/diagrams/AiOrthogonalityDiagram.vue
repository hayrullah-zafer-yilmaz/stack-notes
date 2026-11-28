<template>
  <DiagramFrame caption="Bostrom'un ortogonallik tezi: zeka düzeyi ile nihai hedef birbirinden bağımsız iki eksendir. Bir sistemin çok zeki olması, hedefinin insanlar için iyi olacağını garanti etmez. Vurgulu nokta, Bostrom'un ünlü ataç örneğidir: tek hedefi olabildiğince çok ataç üretmek olan çok zeki bir sistem.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="yza16-title yza16-desc">
      <title id="yza16-title">Ortogonallik tezi: zeka ve hedef bağımsızdır</title>
      <desc id="yza16-desc">Yatay eksen düşükten yükseğe zeka düzeyi, dikey eksende dört nihai hedef: insanlara yardım etmek, olabildiğince çok ataç üretmek, satranç oyunlarını kazanmak, pi sayısının basamaklarını hesaplamak. Her hedef satırında düşük, orta ve yüksek zeka düzeylerinde birer nokta vardır. Yüksek zeka ile ataç üretme hedefinin kesiştiği nokta vurgulanmış ve tehlikeli bir bileşim olarak işaretlenmiştir.</desc>
      <defs>
        <marker id="yza16-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="360" y="22">Hemen her hedef, hemen her zeka düzeyiyle bir araya gelebilir</text>

      <text class="t-sm t-end" x="225" y="60">İnsanlara yardım etmek</text>
      <text class="t-sm t-end" x="225" y="110">Olabildiğince çok ataç üretmek</text>
      <text class="t-sm t-end" x="225" y="160">Satranç oyunlarını kazanmak</text>
      <text class="t-sm t-end" x="225" y="210">Pi'nin basamaklarını hesaplamak</text>

      <path class="l l-thin l-dash" d="M240 60 H690" />
      <path class="l l-thin l-dash" d="M240 110 H690" />
      <path class="l l-thin l-dash" d="M240 160 H690" />
      <path class="l l-thin l-dash" d="M240 210 H690" />

      <circle class="dot" cx="300" cy="60" r="5" />
      <circle class="dot" cx="460" cy="60" r="5" />
      <circle class="dot" cx="630" cy="60" r="5" />
      <circle class="dot" cx="300" cy="110" r="5" />
      <circle class="dot" cx="460" cy="110" r="5" />
      <circle class="dot-accent" cx="630" cy="110" r="7" />
      <circle class="dot" cx="300" cy="160" r="5" />
      <circle class="dot" cx="460" cy="160" r="5" />
      <circle class="dot" cx="630" cy="160" r="5" />
      <circle class="dot" cx="300" cy="210" r="5" />
      <circle class="dot" cx="460" cy="210" r="5" />
      <circle class="dot" cx="630" cy="210" r="5" />

      <text class="t-xs t-danger" x="560" y="130">çok zeki ama hedefi ataç: tehlikeli bileşim</text>

      <path class="l-axis" d="M240 250 H698" marker-end="url(#yza16-ah)" />
      <text class="t-xs t-muted" x="300" y="268">düşük</text>
      <text class="t-xs t-muted" x="460" y="268">orta</text>
      <text class="t-xs t-muted" x="630" y="268">yüksek</text>
      <text class="t-sm t-b" x="465" y="290">Zeka düzeyi</text>
    </svg>
  </DiagramFrame>
</template>
