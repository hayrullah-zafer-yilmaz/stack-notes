<template>
  <DiagramFrame caption="Görünmez karakterlerin davranışı, hangi sınıfa girdiklerine ve nerede durduklarına göre değişir. Yeşil zararsız, sarı sessiz bir fark, kırmızı hata ya da fark edilmesi zor bir yanlışlık demektir. En sinsi olanlar ZWNJ ve ZWJ'dir: hata vermeden tanımlayıcının içine girip farklı bir ad oluştururlar.">
    <svg viewBox="0 0 720 286" role="img" aria-labelledby="c11-title c11-desc">
      <title id="c11-title">Görünmez karakterler: kodda, metinde ve trim() karşısında</title>
      <desc id="c11-desc">Beş satır ve üç sütunluk bir tablo. NBSP (U+00A0): kodda boşluktur, sorun yok; metinde normal boşlukla eşit değildir; trim() siler. ZWSP (U+200B): kodda SyntaxError verir; metinde sessizce kalır; trim() silmez. ZWNJ ve ZWJ (U+200C, U+200D): kodda tanımlayıcıya karışıp farklı bir ad oluşturur; metinde sessizce kalır; trim() silmez. BOM (U+FEFF): kodda boşluktur; metinde JSON.parse hatasına yol açar; trim() siler. LS (U+2028): kodda satır sonudur ve ASI ile tek satırlık yorumu etkiler; metinde ES2019'dan beri serbesttir; trim() siler.</desc>

      <rect class="n-strong" x="20" y="16" width="190" height="32" rx="4" />
      <text class="t-sm t-b" x="115" y="32">Karakter</text>
      <rect class="n-strong" x="218" y="16" width="180" height="32" rx="4" />
      <text class="t-sm t-b" x="308" y="32">Kodda (token arasında)</text>
      <rect class="n-strong" x="406" y="16" width="180" height="32" rx="4" />
      <text class="t-sm t-b" x="496" y="32">Metnin içinde</text>
      <rect class="n-strong" x="594" y="16" width="106" height="32" rx="4" />
      <text class="t-sm t-b t-mono" x="647" y="32">trim()</text>

      <rect class="n" x="20" y="56" width="190" height="38" rx="4" />
      <text class="t-sm t-b" x="115" y="68">NBSP</text>
      <text class="t-xs t-mono t-muted" x="115" y="84">U+00A0</text>
      <rect class="n-tip" x="218" y="56" width="180" height="38" rx="4" />
      <text class="t-sm t-on-tip" x="308" y="75">boşluk: sorun yok</text>
      <rect class="n-warn" x="406" y="56" width="180" height="38" rx="4" />
      <text class="t-sm t-on-warn" x="496" y="75">' ' ile eşit değil</text>
      <rect class="n-tip" x="594" y="56" width="106" height="38" rx="4" />
      <text class="t-sm t-on-tip" x="647" y="75">siler</text>

      <rect class="n" x="20" y="100" width="190" height="38" rx="4" />
      <text class="t-sm t-b" x="115" y="112">ZWSP</text>
      <text class="t-xs t-mono t-muted" x="115" y="128">U+200B</text>
      <rect class="n-danger" x="218" y="100" width="180" height="38" rx="4" />
      <text class="t-sm t-on-danger" x="308" y="119">SyntaxError</text>
      <rect class="n-warn" x="406" y="100" width="180" height="38" rx="4" />
      <text class="t-sm t-on-warn" x="496" y="119">sessizce kalır</text>
      <rect class="n-danger" x="594" y="100" width="106" height="38" rx="4" />
      <text class="t-sm t-on-danger" x="647" y="119">silmez</text>

      <rect class="n" x="20" y="144" width="190" height="38" rx="4" />
      <text class="t-sm t-b" x="115" y="156">ZWNJ / ZWJ</text>
      <text class="t-xs t-mono t-muted" x="115" y="172">U+200C / U+200D</text>
      <rect class="n-danger" x="218" y="144" width="180" height="38" rx="4" />
      <text class="t-sm t-on-danger" x="308" y="163">ada karışır: farklı ad</text>
      <rect class="n-warn" x="406" y="144" width="180" height="38" rx="4" />
      <text class="t-sm t-on-warn" x="496" y="163">sessizce kalır</text>
      <rect class="n-danger" x="594" y="144" width="106" height="38" rx="4" />
      <text class="t-sm t-on-danger" x="647" y="163">silmez</text>

      <rect class="n" x="20" y="188" width="190" height="38" rx="4" />
      <text class="t-sm t-b" x="115" y="200">BOM (ZWNBSP)</text>
      <text class="t-xs t-mono t-muted" x="115" y="216">U+FEFF</text>
      <rect class="n-tip" x="218" y="188" width="180" height="38" rx="4" />
      <text class="t-sm t-on-tip" x="308" y="207">boşluk: sorun yok</text>
      <rect class="n-warn" x="406" y="188" width="180" height="38" rx="4" />
      <text class="t-sm t-on-warn" x="496" y="207">JSON.parse hatası</text>
      <rect class="n-tip" x="594" y="188" width="106" height="38" rx="4" />
      <text class="t-sm t-on-tip" x="647" y="207">siler</text>

      <rect class="n" x="20" y="232" width="190" height="38" rx="4" />
      <text class="t-sm t-b" x="115" y="244">LS</text>
      <text class="t-xs t-mono t-muted" x="115" y="260">U+2028</text>
      <rect class="n-warn" x="218" y="232" width="180" height="38" rx="4" />
      <text class="t-sm t-on-warn" x="308" y="251">satır sonu: ASI, // biter</text>
      <rect class="n-tip" x="406" y="232" width="180" height="38" rx="4" />
      <text class="t-sm t-on-tip" x="496" y="251">ES2019'dan beri serbest</text>
      <rect class="n-tip" x="594" y="232" width="106" height="38" rx="4" />
      <text class="t-sm t-on-tip" x="647" y="251">siler</text>
    </svg>
  </DiagramFrame>
</template>
