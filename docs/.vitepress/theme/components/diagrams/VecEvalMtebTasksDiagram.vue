<template>
  <DiagramFrame caption="MTEB'in ilk sürümündeki (2022) sekiz görev türü ve her birinin ana ölçüsü. Bir modeli seçerken genel ortalamaya değil, kendi işinize karşılık gelen görev türünün puanına bakın: anlamsal arama için getirme (nDCG@10), metinleri gruplamak için kümeleme.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="vcd20-title vcd20-desc">
      <title id="vcd20-title">MTEB görev türleri ve ölçüleri</title>
      <desc id="vcd20-desc">Dört sütun ve iki satırdan oluşan sekiz kutu. İki dilli eşleştirme, F1. Sınıflandırma, doğruluk. Kümeleme, V-measure. Çift sınıflandırma, ortalama kesinlik. Yeniden sıralama, MAP. Getirme, nDCG@10, vurgulu. Anlamsal metin benzerliği, Spearman. Özetleme, Spearman. Altta not: 58 veri kümesi, 112 dil, 33 model.</desc>

      <rect class="n" x="20" y="20" width="160" height="80" rx="8" />
      <text class="t-sm t-b" x="100" y="46">İki dilli eşleştirme</text>
      <text class="t-xs t-muted" x="100" y="64">bitext mining</text>
      <text class="t-xs t-mono" x="100" y="84">F1</text>

      <rect class="n" x="196" y="20" width="160" height="80" rx="8" />
      <text class="t-sm t-b" x="276" y="46">Sınıflandırma</text>
      <text class="t-xs t-muted" x="276" y="64">classification</text>
      <text class="t-xs t-mono" x="276" y="84">doğruluk</text>

      <rect class="n" x="372" y="20" width="160" height="80" rx="8" />
      <text class="t-sm t-b" x="452" y="46">Kümeleme</text>
      <text class="t-xs t-muted" x="452" y="64">clustering</text>
      <text class="t-xs t-mono" x="452" y="84">V-measure</text>

      <rect class="n" x="548" y="20" width="152" height="80" rx="8" />
      <text class="t-sm t-b" x="624" y="46">Çift sınıflandırma</text>
      <text class="t-xs t-muted" x="624" y="64">pair classification</text>
      <text class="t-xs t-mono" x="624" y="84">AP</text>

      <rect class="n" x="20" y="116" width="160" height="80" rx="8" />
      <text class="t-sm t-b" x="100" y="142">Yeniden sıralama</text>
      <text class="t-xs t-muted" x="100" y="160">reranking</text>
      <text class="t-xs t-mono" x="100" y="180">MAP</text>

      <rect class="n-accent" x="196" y="116" width="160" height="80" rx="8" />
      <text class="t-sm t-b t-on-accent" x="276" y="142">Getirme</text>
      <text class="t-xs t-on-accent" x="276" y="160">retrieval</text>
      <text class="t-xs t-mono t-b t-on-accent" x="276" y="180">nDCG@10</text>

      <rect class="n" x="372" y="116" width="160" height="80" rx="8" />
      <text class="t-sm t-b" x="452" y="142">Metin benzerliği</text>
      <text class="t-xs t-muted" x="452" y="160">STS</text>
      <text class="t-xs t-mono" x="452" y="180">Spearman</text>

      <rect class="n" x="548" y="116" width="152" height="80" rx="8" />
      <text class="t-sm t-b" x="624" y="142">Özetleme</text>
      <text class="t-xs t-muted" x="624" y="160">summarization</text>
      <text class="t-xs t-mono" x="624" y="180">Spearman</text>

      <text class="t-xs t-muted" x="360" y="226">MTEB (2022): 8 görev türü · 58 veri kümesi · 112 dil · 33 model</text>
    </svg>
  </DiagramFrame>
</template>
