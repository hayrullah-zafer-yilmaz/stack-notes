<template>
  <DiagramFrame caption="Ayrıştır ve yeniden birleştir (decompose-then-recompose). Belge bir ya da iki cümlelik şeritlere bölünür, her şerit soruyla ilgisine göre puanlanır, eşiğin altındakiler atılır ve kalanlar belgedeki sırasıyla yan yana konur. Böylece bağlama belgenin tamamı değil, soruyla ilgili birkaç cümlesi girer. Puanlar bu sayfadaki Python örneğinden alınmıştır.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="r10h-title r10h-desc">
      <title id="r10h-title">Bilgi ayıklama: şeritlere böl, puanla, ele, birleştir</title>
      <desc id="r10h-desc">Solda altı şeride bölünmüş bir belge; her şeridin yanında bir puan yazar. Puanı eşiğin üstünde olan iki şerit vurgulu, ötekiler soluktur. Ortadaki ok puanla ve ele diye etiketlenmiştir. Sağda yalnızca iki vurgulu şerit alt alta durur ve bağlam diye etiketlenmiştir.</desc>
      <defs>
        <marker id="r10h-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="20">1. Ayrıştır: şeritler</text>

      <rect class="n-ghost" x="20" y="36" width="250" height="26" rx="5" />
      <text class="t-xs t-muted t-start" x="30" y="49">İzin türleri yıllık, hastalık…</text>
      <text class="t-xs t-mono t-muted" x="300" y="49">0,12</text>

      <rect class="n-ghost" x="20" y="68" width="250" height="26" rx="5" />
      <text class="t-xs t-muted t-start" x="30" y="81">Yıllık izin portaldan talep…</text>
      <text class="t-xs t-mono t-muted" x="300" y="81">0,12</text>

      <rect class="n-tip" x="20" y="100" width="250" height="26" rx="5" />
      <text class="t-xs t-on-tip t-start" x="30" y="113">Hastalık izninde rapor zorunlu…</text>
      <text class="t-xs t-mono t-b t-tip" x="300" y="113">0,25</text>

      <rect class="n-tip" x="20" y="132" width="250" height="26" rx="5" />
      <text class="t-xs t-on-tip t-start" x="30" y="145">Rapor üç iş günü içinde teslim…</text>
      <text class="t-xs t-mono t-b t-tip" x="300" y="145">0,50</text>

      <rect class="n-ghost" x="20" y="164" width="250" height="26" rx="5" />
      <text class="t-xs t-muted t-start" x="30" y="177">Mazeret izni yılda en çok…</text>
      <text class="t-xs t-mono t-muted" x="300" y="177">0,00</text>

      <rect class="n-ghost" x="20" y="196" width="250" height="26" rx="5" />
      <text class="t-xs t-muted t-start" x="30" y="209">Ofis mutfağı her cuma…</text>
      <text class="t-xs t-mono t-muted" x="300" y="209">0,00</text>

      <text class="t-xs t-muted" x="300" y="236">eşik 0,20</text>

      <path class="l" d="M336 130 H420" marker-end="url(#r10h-ah)" />
      <text class="t-xs t-b" x="378" y="116">2. puanla</text>
      <text class="t-xs t-b" x="378" y="146">ve ele</text>

      <text class="t-sm t-b t-start" x="430" y="84">3. Birleştir: bağlam</text>
      <rect class="n-tip" x="430" y="100" width="270" height="26" rx="5" />
      <text class="t-xs t-on-tip t-start" x="440" y="113">Hastalık izninde rapor zorunlu…</text>
      <rect class="n-tip" x="430" y="132" width="270" height="26" rx="5" />
      <text class="t-xs t-on-tip t-start" x="440" y="145">Rapor üç iş günü içinde teslim…</text>
      <text class="t-xs t-muted t-start" x="430" y="180">belgedeki sırası korunur</text>
      <text class="t-xs t-muted t-start" x="430" y="198">255 karakter yerine 97 karakter</text>
    </svg>
  </DiagramFrame>
</template>
