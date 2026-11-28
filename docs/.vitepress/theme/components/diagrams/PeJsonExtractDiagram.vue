<template>
  <DiagramFrame caption="Modelin cevabında JSON çoğu zaman tek başına durmaz. Üst satırda JSON'un önünde ve arkasında açıklama cümleleri vardır: ayıklayıcı ilk geçerli nesnenin başladığı yerden okumaya başlar, nesne bittiğinde durur ve geri kalanı ayrıca döndürür. Alt satırda JSON bir Markdown kod bloğunun içindedir: önce bloğun içi alınır.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="pee6-title pee6-desc">
      <title id="pee6-title">Model cevabından JSON ayıklamak</title>
      <desc id="pee6-desc">Üstte bir cevap üç parçaya bölünmüştür: Tabii, işte sonuç diye başlayan açıklama, ortada JSON nesnesi ve sonda başka bir şey ister misiniz cümlesi. Açıklama atlanır, JSON nesnesi ayıklanır, sondaki cümle artan metin olarak döndürülür. Altta üç satırlık bir Markdown kod bloğu vardır; ortadaki JSON satırı vurgulanmış ve önce kod bloğunun içinin alındığı yazılmıştır.</desc>
      <defs>
        <marker id="pee6-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b t-start" x="20" y="22">1. Açıklamaların arasında JSON</text>

      <rect class="n-ghost" x="20" y="40" width="170" height="44" rx="6" />
      <text class="t-xs t-mono t-muted" x="105" y="62">Tabii! İşte sonuç:</text>
      <rect class="n-tip" x="196" y="40" width="270" height="44" rx="6" />
      <text class="t-xs t-mono t-on-tip" x="331" y="62">{"ekip": "iade", "oncelik": 2}</text>
      <rect class="n-ghost" x="472" y="40" width="228" height="44" rx="6" />
      <text class="t-xs t-mono t-muted" x="586" y="62">Başka bir şey ister misiniz?</text>

      <path class="l l-thin" d="M196 120 V90" marker-end="url(#pee6-ah)" />
      <path class="l l-thin" d="M466 120 V90" marker-end="url(#pee6-ah)" />
      <text class="t-xs t-muted" x="105" y="104">atlanır</text>
      <text class="t-xs t-start" x="202" y="114">raw_decode başlar</text>
      <text class="t-xs t-end" x="460" y="114">nesne biter</text>
      <text class="t-xs t-muted" x="586" y="104">artan metin</text>

      <text class="t-b t-start" x="20" y="152">2. Kod bloğunun içinde JSON</text>

      <rect class="n-ghost" x="20" y="168" width="300" height="30" rx="6" />
      <text class="t-xs t-mono t-start t-muted" x="34" y="183">```json</text>
      <rect class="n-tip" x="20" y="202" width="300" height="30" rx="6" />
      <text class="t-xs t-mono t-start t-on-tip" x="34" y="217">{"ekip": "fatura", "oncelik": 1}</text>
      <rect class="n-ghost" x="20" y="236" width="300" height="30" rx="6" />
      <text class="t-xs t-mono t-start t-muted" x="34" y="251">```</text>

      <path class="l" d="M330 217 H390" marker-end="url(#pee6-ah)" />
      <text class="t-sm t-start" x="400" y="208">önce bloğun içi alınır,</text>
      <text class="t-sm t-start" x="400" y="228">sonra aynı ayıklayıcıdan geçer</text>
    </svg>
  </DiagramFrame>
</template>
