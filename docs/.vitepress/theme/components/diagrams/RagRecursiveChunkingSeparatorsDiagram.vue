<template>
  <DiagramFrame caption="Özyinelemeli bölücünün ayraç merdiveni. Bölücü metinde geçen ilk ayraçla böler. Ortaya çıkan bir bölüm hala boyut sınırını aşıyorsa yalnızca o bölüm bir alt basamaktaki ayraçla yeniden bölünür. Her basamakta kısa bölümler aynı ayraçla, sınıra kadar yeniden birleştirilir. Son basamak her karakteri ayırır ve yalnızca başka çare kalmadığında kullanılır.">
    <svg viewBox="0 0 720 230" role="img" aria-labelledby="r05h-title r05h-desc">
      <title id="r05h-title">Ayraç merdiveni</title>
      <desc id="r05h-desc">Soldan sağa aşağı inen dört basamak: boş satır ile paragraf, satır sonu ile satır, boşluk ile sözcük ve boş dize ile karakter. Basamaklar arasındaki oklarda "bölüm hala büyükse" yazar. Sağ üstte LangChain'in Markdown listesinin başlıklar, kod bloğu sonu ve yatay çizgilerle başladığını anlatan bir not var.</desc>
      <defs>
        <marker id="r05h-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="20" y="20" width="150" height="46" rx="6" />
      <text class="t-sm t-b t-mono t-on-accent" x="95" y="36">"\n\n"</text>
      <text class="t-xs t-on-accent" x="95" y="54">paragraf</text>

      <rect class="n-info" x="190" y="72" width="150" height="46" rx="6" />
      <text class="t-sm t-b t-mono t-on-info" x="265" y="88">"\n"</text>
      <text class="t-xs t-on-info" x="265" y="106">satır</text>

      <rect class="n-tip" x="360" y="124" width="150" height="46" rx="6" />
      <text class="t-sm t-b t-mono t-on-tip" x="435" y="140">" "</text>
      <text class="t-xs t-on-tip" x="435" y="158">sözcük</text>

      <rect class="n-warn" x="530" y="176" width="150" height="46" rx="6" />
      <text class="t-sm t-b t-mono t-on-warn" x="605" y="192">""</text>
      <text class="t-xs t-on-warn" x="605" y="210">karakter (son çare)</text>

      <path class="l" d="M170 43 H265 V68" marker-end="url(#r05h-ah)" />
      <path class="l" d="M340 95 H435 V120" marker-end="url(#r05h-ah)" />
      <path class="l" d="M510 147 H605 V172" marker-end="url(#r05h-ah)" />
      <text class="t-xs t-muted t-start" x="178" y="34">bölüm hala büyükse</text>
      <text class="t-xs t-muted t-start" x="348" y="86">bölüm hala büyükse</text>
      <text class="t-xs t-muted t-start" x="518" y="138">bölüm hala büyükse</text>

      <rect class="n-ghost" x="420" y="14" width="280" height="64" rx="6" />
      <text class="t-xs t-b t-start" x="432" y="30">LangChain Markdown listesi önce:</text>
      <text class="t-xs t-mono t-start" x="432" y="48">başlıklar: "\n#{1,6} "</text>
      <text class="t-xs t-start" x="432" y="66">kod bloğu sonu, yatay çizgiler</text>

      <text class="t-xs t-start" x="20" y="150">Her basamakta kısa bölümler</text>
      <text class="t-xs t-start" x="20" y="166">aynı ayraçla sınıra kadar</text>
      <text class="t-xs t-start" x="20" y="182">yeniden birleştirilir.</text>
    </svg>
  </DiagramFrame>
</template>
