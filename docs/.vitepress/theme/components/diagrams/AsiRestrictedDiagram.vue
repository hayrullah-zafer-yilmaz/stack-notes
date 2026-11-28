<template>
  <DiagramFrame caption="return kısıtlı bir üretimdir: return ile döndürülecek ifade arasında satır sonu olamaz. Satır sonu görülünce return'den hemen sonra ; eklenir; alttaki süslü parantezler artık nesne değil, içinde etiketli bir deyim bulunan bir bloktur. Fonksiyon hiçbir hata vermeden undefined döndürür. Çözüm, ifadeyi return ile aynı satırda başlatmaktır.">
    <svg viewBox="0 0 720 316" role="img" aria-labelledby="d4-title d4-desc">
      <title id="d4-title">return'den sonra satır sonu</title>
      <desc id="d4-desc">Solda yazılan kod: return satırı, altında { tema: 'koyu' } nesnesi. Sağda motorun gördüğü kod: return'den sonra ve 'koyu' ifadesinden sonra birer noktalı virgül eklenmiştir; süslü parantezler blok olmuştur. Altta beklenen sonuç nesne, gerçek sonuç undefined olarak gösterilir. En altta doğru yazım: return { tema: 'koyu' } tek satırda başlar.</desc>
      <defs>
        <marker id="d4-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b" x="185" y="24">Yazdığınız</text>
      <rect class="n-plain" x="20" y="40" width="310" height="116" rx="6" />
      <text class="t-mono t-start" x="40" y="64">function ayarlar() {</text>
      <text class="t-mono t-start" x="60" y="88">return</text>
      <text class="t-mono t-start" x="60" y="112">{ tema: 'koyu' }</text>
      <text class="t-mono t-start" x="40" y="136">}</text>

      <path class="l" d="M334 98 H382" marker-end="url(#d4-ah)" />
      <text class="t-xs t-muted" x="358" y="86">ASI</text>

      <text class="t-b" x="545" y="24">Motorun gördüğü</text>
      <rect class="n-plain" x="390" y="40" width="310" height="116" rx="6" />
      <text class="t-mono t-start" x="410" y="64">function ayarlar() {</text>
      <text class="t-mono t-start" x="430" y="88">return<tspan class="t-accent t-b">;</tspan></text>
      <text class="t-mono t-start" x="430" y="112">{ tema: 'koyu'<tspan class="t-accent t-b">;</tspan> }</text>
      <text class="t-mono t-start" x="410" y="136">}</text>
      <text class="t-xs t-accent t-end" x="690" y="88">eklendi</text>
      <text class="t-xs t-muted t-end" x="690" y="112">blok + etiket</text>

      <rect class="n-warn" x="20" y="176" width="310" height="44" rx="6" />
      <text class="t-sm t-on-warn" x="175" y="198">Beklenen: { tema: 'koyu' } nesnesi</text>

      <rect class="n-danger" x="390" y="176" width="310" height="44" rx="6" />
      <text class="t-sm t-on-danger" x="545" y="198">Gerçek: ayarlar() → undefined, hata yok</text>

      <text class="t-b" x="360" y="246">Doğrusu: ifade return ile aynı satırda başlar</text>
      <rect class="n-tip" x="170" y="262" width="380" height="40" rx="6" />
      <text class="t-mono t-on-tip" x="360" y="282">return { tema: 'koyu' }</text>
    </svg>
  </DiagramFrame>
</template>
