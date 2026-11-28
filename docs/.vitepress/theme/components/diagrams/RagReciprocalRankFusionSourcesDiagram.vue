<template>
  <DiagramFrame caption="RAG'de birleştirilecek listelerin üç kaynağı: birden çok getirici, birden çok sorgu ve birden çok bilgi kaynağı. Her liste kendi yetki filtresinden geçer; listeler parça kimliğiyle tekilleştirilip RRF ile birleştirilir. RRF yalnızca listelerin uzlaşmasını ölçtüğü için seçimi ve eşiği ardından gelen yeniden sıralayıcı yapar.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="r09g-title r09g-desc">
      <title id="r09g-title">RAG'de RRF'ye giden listeler ve sonrası</title>
      <desc id="r09g-desc">Solda üç kutu: hibrit getirme ile BM25 ve vektör listeleri, çoklu sorgu ile asıl soru ve varyantların listeleri, birden çok kaynak ile wiki ve destek kayıtlarının listeleri. Üç kutudan oklar ortadaki tekilleştirme ve RRF kutusuna gider. Oradan yeniden sıralayıcıya, sonra bağlama ok gider. Altta bir not: RRF uzlaşmayı ölçer, ilgiyi ve eşiği yeniden sıralayıcı belirler.</desc>
      <defs>
        <marker id="r09g-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="20" y="20" width="170" height="56" rx="8" />
      <text class="t-sm t-b t-on-info" x="105" y="40">Hibrit getirme</text>
      <text class="t-xs t-on-info" x="105" y="60">BM25 + vektör</text>

      <rect class="n-info" x="20" y="100" width="170" height="56" rx="8" />
      <text class="t-sm t-b t-on-info" x="105" y="120">Çoklu sorgu</text>
      <text class="t-xs t-on-info" x="105" y="140">asıl soru + varyantlar</text>

      <rect class="n-info" x="20" y="180" width="170" height="56" rx="8" />
      <text class="t-sm t-b t-on-info" x="105" y="200">Birden çok kaynak</text>
      <text class="t-xs t-on-info" x="105" y="220">wiki, destek kayıtları</text>

      <path class="l" d="M190 48 C225 48 225 110 256 110" marker-end="url(#r09g-ah)" />
      <path class="l" d="M190 128 H256" marker-end="url(#r09g-ah)" />
      <path class="l" d="M190 208 C225 208 225 150 256 150" marker-end="url(#r09g-ah)" />
      <text class="t-xs t-warn" x="225" y="20">her listede</text>
      <text class="t-xs t-warn" x="225" y="34">yetki filtresi</text>

      <rect class="n-accent" x="260" y="80" width="170" height="100" rx="8" />
      <text class="t-sm t-b t-on-accent" x="345" y="106">Tekilleştir + RRF</text>
      <text class="t-xs t-on-accent" x="345" y="130">anahtar: parça kimliği</text>
      <text class="t-xs t-on-accent" x="345" y="150">ağırlık: asıl soru</text>

      <path class="l" d="M430 130 H466" marker-end="url(#r09g-ah)" />

      <rect class="n-warn" x="470" y="95" width="120" height="70" rx="8" />
      <text class="t-xs t-b t-on-warn" x="530" y="120">Yeniden sıralayıcı</text>
      <text class="t-xs t-on-warn" x="530" y="140">asıl soru + eşik</text>

      <path class="l" d="M590 130 H616" marker-end="url(#r09g-ah)" />

      <rect class="n-tip" x="620" y="105" width="80" height="50" rx="8" />
      <text class="t-sm t-b t-on-tip" x="660" y="123">Bağlam</text>
      <text class="t-xs t-on-tip" x="660" y="141">n parça</text>

      <text class="t-xs t-muted" x="480" y="222">RRF uzlaşmayı ölçer;</text>
      <text class="t-xs t-muted" x="480" y="238">ilgiyi ve eşiği yeniden sıralayıcı belirler.</text>
    </svg>
  </DiagramFrame>
</template>
