<template>
  <DiagramFrame caption="Aynı kelime, iki farklı sözlükle. Türkçe ekleri tanımayan bir sözlük evlerimizden kelimesini 9 parçaya böler; ekleri tanıyan bir sözlük ise 4 parçada bitirir. Her parça bir token'dır, yani ücret ve bağlam penceresi açısından ilk durum iki kat pahalıdır. Sözlükler örnek amaçlıdır.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="lmb1-title lmb1-desc">
      <title id="lmb1-title">Türkçe bir kelimenin iki sözlükle token'lara bölünmesi</title>
      <desc id="lmb1-desc">Üstte evlerimizden kelimesi. Altında biçimbirimleri: ev, ler, imiz, den. İngilizce ağırlıklı sözlük kelimeyi ev, l, e, r, i, m, i, z, den olarak dokuz token'a böler. Türkçe ekleri bilen sözlük ev, ler, imiz, den olarak dört token'a böler.</desc>

      <text class="t-sm t-b t-start" x="20" y="40">Kelime</text>
      <rect class="n-strong" x="200" y="20" width="490" height="40" rx="6" />
      <text class="t-b t-mono" x="445" y="40">evlerimizden</text>

      <text class="t-sm t-b t-start" x="20" y="98">Biçimbirimler</text>
      <text class="t-xs t-muted t-start" x="20" y="116">anlamlı 4 parça</text>
      <rect class="n-tip" x="200" y="80" width="115" height="52" rx="6" />
      <text class="t-b t-mono t-on-tip" x="257" y="98">ev</text>
      <text class="t-xs t-on-tip" x="257" y="118">kök: ev</text>
      <rect class="n-tip" x="325" y="80" width="115" height="52" rx="6" />
      <text class="t-b t-mono t-on-tip" x="382" y="98">ler</text>
      <text class="t-xs t-on-tip" x="382" y="118">çoğul eki</text>
      <rect class="n-tip" x="450" y="80" width="115" height="52" rx="6" />
      <text class="t-b t-mono t-on-tip" x="507" y="98">imiz</text>
      <text class="t-xs t-on-tip" x="507" y="118">iyelik: bizim</text>
      <rect class="n-tip" x="575" y="80" width="115" height="52" rx="6" />
      <text class="t-b t-mono t-on-tip" x="632" y="98">den</text>
      <text class="t-xs t-on-tip" x="632" y="118">ayrılma eki</text>

      <text class="t-sm t-b t-start" x="20" y="164">İngilizce ağırlıklı</text>
      <text class="t-xs t-muted t-start" x="20" y="182">sözlük: 9 token</text>
      <rect class="n-warn" x="200" y="152" width="50" height="40" rx="5" />
      <text class="t-mono t-on-warn" x="225" y="172">ev</text>
      <rect class="n-warn" x="255" y="152" width="50" height="40" rx="5" />
      <text class="t-mono t-on-warn" x="280" y="172">l</text>
      <rect class="n-warn" x="310" y="152" width="50" height="40" rx="5" />
      <text class="t-mono t-on-warn" x="335" y="172">e</text>
      <rect class="n-warn" x="365" y="152" width="50" height="40" rx="5" />
      <text class="t-mono t-on-warn" x="390" y="172">r</text>
      <rect class="n-warn" x="420" y="152" width="50" height="40" rx="5" />
      <text class="t-mono t-on-warn" x="445" y="172">i</text>
      <rect class="n-warn" x="475" y="152" width="50" height="40" rx="5" />
      <text class="t-mono t-on-warn" x="500" y="172">m</text>
      <rect class="n-warn" x="530" y="152" width="50" height="40" rx="5" />
      <text class="t-mono t-on-warn" x="555" y="172">i</text>
      <rect class="n-warn" x="585" y="152" width="50" height="40" rx="5" />
      <text class="t-mono t-on-warn" x="610" y="172">z</text>
      <rect class="n-warn" x="640" y="152" width="50" height="40" rx="5" />
      <text class="t-mono t-on-warn" x="665" y="172">den</text>

      <text class="t-sm t-b t-start" x="20" y="222">Türkçe ekli</text>
      <text class="t-xs t-muted t-start" x="20" y="240">sözlük: 4 token</text>
      <rect class="n-info" x="200" y="212" width="115" height="40" rx="5" />
      <text class="t-mono t-on-info" x="257" y="232">ev</text>
      <rect class="n-info" x="325" y="212" width="115" height="40" rx="5" />
      <text class="t-mono t-on-info" x="382" y="232">ler</text>
      <rect class="n-info" x="450" y="212" width="115" height="40" rx="5" />
      <text class="t-mono t-on-info" x="507" y="232">imiz</text>
      <rect class="n-info" x="575" y="212" width="115" height="40" rx="5" />
      <text class="t-mono t-on-info" x="632" y="232">den</text>

      <text class="t-xs t-muted" x="360" y="276">Parça sayısı token sayısıdır: daha çok token, daha yüksek ücret ve daha çabuk dolan bir bağlam penceresi demektir.</text>
    </svg>
  </DiagramFrame>
</template>
