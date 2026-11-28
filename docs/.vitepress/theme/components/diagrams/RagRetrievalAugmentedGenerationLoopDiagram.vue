<template>
  <DiagramFrame caption="Bir RAG isteğinin yolu. Getirici soruya göre indeksten ilgili parçaları bulur (getirme), prompt kurucu bu parçaları talimat ve soruyla birlikte prompt'a yerleştirir (zenginleştirme), LLM cevabı bu prompt'a dayanarak üretir (üretim). Soru hem getiriciye hem prompt'a gider; cevap, kullandığı parçaların kaynaklarıyla birlikte döner.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="r01a-title r01a-desc">
      <title id="r01a-title">RAG döngüsü: getir, zenginleştir, üret</title>
      <desc id="r01a-desc">Soldan sağa beş kutu: soru, getirici, prompt kurucu, LLM ve cevap. Getiricinin altında indeks kutusu vardır; getirici indeksten okur. Getiriciden prompt kurucuya ilk k parça gider. Sorudan prompt kurucuya üstten kesik bir ok gider. Altta üç etiket adımları adlandırır: getirme, zenginleştirme, üretim.</desc>
      <defs>
        <marker id="r01a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <path class="l l-dash" d="M55 110 V60 H383 V106" marker-end="url(#r01a-ah)" />
      <text class="t-xs t-muted" x="219" y="48">soru prompt'a da girer</text>

      <rect class="n" x="10" y="110" width="90" height="50" rx="8" />
      <text class="t-sm t-b" x="55" y="128">Soru</text>
      <text class="t-xs t-muted" x="55" y="146">kullanıcıdan</text>

      <path class="l" d="M100 135 H131" marker-end="url(#r01a-ah)" />

      <rect class="n-info" x="135" y="110" width="126" height="50" rx="8" />
      <text class="t-sm t-b t-on-info" x="198" y="128">Getirici</text>
      <text class="t-xs t-on-info" x="198" y="146">benzerlik araması</text>

      <rect class="n" x="135" y="195" width="126" height="50" rx="8" />
      <text class="t-sm t-b" x="198" y="213">İndeks</text>
      <text class="t-xs t-muted" x="198" y="231">parça ve vektörler</text>
      <path class="l" d="M198 195 V164" marker-end="url(#r01a-ah)" />

      <path class="l" d="M261 135 H316" marker-end="url(#r01a-ah)" />
      <text class="t-xs t-b" x="290" y="100">ilk k parça</text>

      <rect class="n-accent" x="320" y="110" width="126" height="50" rx="8" />
      <text class="t-sm t-b t-on-accent" x="383" y="128">Prompt kurucu</text>
      <text class="t-xs t-on-accent" x="383" y="146">bağlamı ekler</text>

      <path class="l" d="M446 135 H492" marker-end="url(#r01a-ah)" />

      <rect class="n-accent" x="496" y="110" width="90" height="50" rx="8" />
      <text class="t-sm t-b t-on-accent" x="541" y="128">LLM</text>
      <text class="t-xs t-on-accent" x="541" y="146">cevabı üretir</text>

      <path class="l" d="M586 135 H616" marker-end="url(#r01a-ah)" />

      <rect class="n-tip" x="620" y="110" width="92" height="50" rx="8" />
      <text class="t-sm t-b t-on-tip" x="666" y="128">Cevap</text>
      <text class="t-xs t-on-tip" x="666" y="146">ve kaynakları</text>

      <path class="l l-thin" d="M135 262 H261" />
      <text class="t-xs t-b t-info" x="198" y="276">1. getirme (R)</text>
      <path class="l l-thin" d="M320 262 H446" />
      <text class="t-xs t-b t-accent" x="383" y="276">2. zenginleştirme (A)</text>
      <path class="l l-thin" d="M496 262 H586" />
      <text class="t-xs t-b t-accent" x="541" y="276">3. üretim (G)</text>
    </svg>
  </DiagramFrame>
</template>
