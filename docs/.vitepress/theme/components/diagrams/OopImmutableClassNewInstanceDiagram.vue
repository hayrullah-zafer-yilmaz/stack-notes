<template>
  <DiagramFrame caption="Değişmez Para sınıfında hiçbir metot var olan nesneye dokunmaz. Carp ve Ekle, sonucu yeni bir Para nesnesi olarak döndürür. Her değişken kendi nesnesini göstermeye devam eder; 100,00 TRY'lik ilk fiyat, üzerinde yapılan bütün hesaplardan sonra da 100,00 TRY'dir.">
    <svg viewBox="0 0 720 230" role="img" aria-labelledby="c320a-title c320a-desc">
      <title id="c320a-title">Değişmez nesnede her işlem yeni bir nesne üretir</title>
      <desc id="c320a-desc">Üç Para nesnesi soldan sağa dizili: 100,00 TRY, 120,00 TRY ve 135,00 TRY. Aralarındaki oklar Carp(1.20m) ve Ekle(15 TRY) çağrılarını gösteriyor. Her nesnenin üstünde onu gösteren değişken yazıyor: fiyat, kdvli ve toplam.</desc>
      <defs>
        <marker id="c320a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c320a-ahm" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-plain" x="40" y="20" width="120" height="34" rx="6" />
      <text class="t-sm t-mono" x="100" y="42">fiyat</text>
      <rect class="n-plain" x="300" y="20" width="120" height="34" rx="6" />
      <text class="t-sm t-mono" x="360" y="42">kdvli</text>
      <rect class="n-plain" x="560" y="20" width="120" height="34" rx="6" />
      <text class="t-sm t-mono" x="620" y="42">toplam</text>

      <path class="l" d="M100 54 V86" marker-end="url(#c320a-ahm)" />
      <path class="l" d="M360 54 V86" marker-end="url(#c320a-ahm)" />
      <path class="l" d="M620 54 V86" marker-end="url(#c320a-ahm)" />

      <rect class="n-tip" x="20" y="90" width="160" height="70" rx="8" />
      <text class="t-xs t-on-tip" x="100" y="112">Para nesnesi</text>
      <text class="t-lg t-on-tip" x="100" y="140">100,00 TRY</text>

      <rect class="n-tip" x="280" y="90" width="160" height="70" rx="8" />
      <text class="t-xs t-on-tip" x="360" y="112">yeni Para nesnesi</text>
      <text class="t-lg t-on-tip" x="360" y="140">120,00 TRY</text>

      <rect class="n-tip" x="540" y="90" width="160" height="70" rx="8" />
      <text class="t-xs t-on-tip" x="620" y="112">yeni Para nesnesi</text>
      <text class="t-lg t-on-tip" x="620" y="140">135,00 TRY</text>

      <path class="l-accent" d="M180 125 H276" marker-end="url(#c320a-ah)" />
      <text class="t-xs t-mono t-accent" x="228" y="116">Carp(1.20m)</text>
      <path class="l-accent" d="M440 125 H536" marker-end="url(#c320a-ah)" />
      <text class="t-xs t-mono t-accent" x="488" y="116">Ekle(15 TRY)</text>

      <text class="t-xs t-muted" x="100" y="190">hala 100,00 TRY</text>
      <text class="t-xs t-muted" x="360" y="190">hala 120,00 TRY</text>
      <text class="t-xs t-muted" x="360" y="214">Hiçbir nesnenin alanı değişmedi; her işlem yeni bir nesne üretti.</text>
    </svg>
  </DiagramFrame>
</template>
