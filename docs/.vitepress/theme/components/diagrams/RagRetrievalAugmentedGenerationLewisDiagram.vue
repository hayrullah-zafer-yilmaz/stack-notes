<template>
  <DiagramFrame caption="Lewis ve arkadaşlarının (2020) özgün RAG modeli. Sorgu kodlayıcı soruyu vektöre çevirir, en yakın komşu araması 21 milyon Wikipedia parçalık indeksten ilk k belgeyi bulur, BART-large üretici cevabı soru ve bu belgelerle birlikte üretir. Sorgu kodlayıcı ile üretici birlikte eğitilir; belge kodlayıcı ve indeks sabit kalır. İndeks değiştirilerek modelin bilgisi yeniden eğitim olmadan güncellenebilir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="r01b-title r01b-desc">
      <title id="r01b-title">Özgün RAG modelinin parçaları</title>
      <desc id="r01b-desc">Soldan sağa: soru, sorgu kodlayıcı (BERT-base), en yakın komşu araması, üretici (BART-large) ve cevap. Aramanın altında Wikipedia belge indeksi vardır. Sorudan üreticiye üstten kesik bir ok gider. Sorgu kodlayıcının ve üreticinin altında eğitimde güncellendikleri, indeksin altında parametrik olmayan bellek olduğu ve sabit kaldığı yazar.</desc>
      <defs>
        <marker id="r01b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <path class="l l-dash" d="M50 110 V40 H520 V100" marker-end="url(#r01b-ah)" />
      <text class="t-xs t-muted" x="285" y="28">soru üreticiye de verilir</text>

      <rect class="n" x="10" y="110" width="80" height="44" rx="8" />
      <text class="t-sm t-b" x="50" y="132">Soru</text>

      <path class="l" d="M90 132 H116" marker-end="url(#r01b-ah)" />

      <rect class="n-info" x="120" y="104" width="140" height="56" rx="8" />
      <text class="t-sm t-b t-on-info" x="190" y="124">Sorgu kodlayıcı</text>
      <text class="t-xs t-on-info" x="190" y="142">BERT-base (DPR)</text>

      <path class="l" d="M260 132 H296" marker-end="url(#r01b-ah)" />

      <rect class="n" x="300" y="104" width="140" height="56" rx="8" />
      <text class="t-sm t-b" x="370" y="124">En yakın komşu</text>
      <text class="t-xs t-muted" x="370" y="142">araması (FAISS)</text>

      <rect class="n" x="285" y="196" width="170" height="56" rx="8" />
      <text class="t-sm t-b" x="370" y="216">Belge indeksi</text>
      <text class="t-xs t-muted" x="370" y="234">21 milyon Wikipedia parçası</text>
      <path class="l" d="M370 196 V164" marker-end="url(#r01b-ah)" />

      <path class="l" d="M440 132 H476" marker-end="url(#r01b-ah)" />
      <text class="t-xs t-b" x="458" y="92">ilk k</text>

      <rect class="n-accent" x="480" y="104" width="120" height="56" rx="8" />
      <text class="t-sm t-b t-on-accent" x="540" y="124">Üretici</text>
      <text class="t-xs t-on-accent" x="540" y="142">BART-large</text>

      <path class="l" d="M600 132 H626" marker-end="url(#r01b-ah)" />

      <rect class="n-tip" x="630" y="110" width="80" height="44" rx="8" />
      <text class="t-sm t-b t-on-tip" x="670" y="132">Cevap</text>

      <text class="t-xs t-b t-tip" x="190" y="178">eğitimde güncellenir</text>
      <text class="t-xs t-b t-accent" x="540" y="178">parametrik bellek</text>
      <text class="t-xs t-tip" x="540" y="194">eğitimde güncellenir</text>
      <text class="t-xs t-b t-info" x="370" y="268">parametrik olmayan bellek</text>
      <text class="t-xs t-muted" x="370" y="284">sabit kalır, değiştirilebilir</text>
    </svg>
  </DiagramFrame>
</template>
