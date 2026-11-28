<template>
  <DiagramFrame caption="Nesnenin şekli, yani hangi özelliklere sahip olduğu, üç dilde farklı zamanda belirlenir. C#'ta sınıf tanımı şekli derleme anında sabitler. Python her nesnenin verisini bir sözlükte tutar ve yeni adları sessizce ekler; __slots__ bunu kapatır. JavaScript nesnesine de çalışma anında özellik eklenip silinebilir; Object.seal bunu kapatır.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="c306b-title c306b-desc">
      <title id="c306b-title">C#, Python ve JavaScript'te nesnenin şekli</title>
      <desc id="c306b-desc">Üç satır ve üç sütunluk bir tablo. Sütunlar C#, Python ve JavaScript. Satırlar: şekil ne zaman belli olur, sınıfta olmayan bir ada değer atayınca ne olur ve şekli sabitlemenin yolu. C#: derleme anında sabit, derleme hatası CS1061, zaten sabit. Python: her nesnede bir __dict__ sözlüğü, ad sessizce eklenir, __slots__. JavaScript: çalışma anında değişir, özellik sessizce eklenir, Object.seal.</desc>

      <rect class="n-accent" x="158" y="20" width="176" height="36" rx="6" />
      <text class="t-sm t-b t-on-accent" x="246" y="38">C#</text>
      <rect class="n-info" x="342" y="20" width="176" height="36" rx="6" />
      <text class="t-sm t-b t-on-info" x="430" y="38">Python</text>
      <rect class="n-warn" x="526" y="20" width="176" height="36" rx="6" />
      <text class="t-sm t-b t-on-warn" x="614" y="38">JavaScript</text>

      <text class="t-xs t-muted t-start" x="20" y="85">şekil</text>
      <text class="t-xs t-muted t-start" x="20" y="101">ne zaman belli?</text>
      <rect class="n" x="158" y="68" width="176" height="48" rx="6" />
      <text class="t-xs" x="246" y="87">derleme anında,</text>
      <text class="t-xs" x="246" y="103">sınıf tanımıyla</text>
      <rect class="n" x="342" y="68" width="176" height="48" rx="6" />
      <text class="t-xs" x="430" y="87">çalışma anında, her</text>
      <text class="t-xs t-mono" x="430" y="103">nesnede bir __dict__</text>
      <rect class="n" x="526" y="68" width="176" height="48" rx="6" />
      <text class="t-xs" x="614" y="87">çalışma anında,</text>
      <text class="t-xs" x="614" y="103">eklenir ve silinir</text>

      <text class="t-xs t-mono t-muted t-start" x="20" y="149">nesne.yeni = 1</text>
      <rect class="n-tip" x="158" y="128" width="176" height="48" rx="6" />
      <text class="t-xs t-on-tip" x="246" y="147">derleme hatası</text>
      <text class="t-xs t-mono t-on-tip" x="246" y="163">CS1061</text>
      <rect class="n-warn" x="342" y="128" width="176" height="48" rx="6" />
      <text class="t-xs t-on-warn" x="430" y="147">sessizce eklenir,</text>
      <text class="t-xs t-on-warn" x="430" y="163">yazım hatası dahil</text>
      <rect class="n-warn" x="526" y="128" width="176" height="48" rx="6" />
      <text class="t-xs t-on-warn" x="614" y="147">sessizce eklenir,</text>
      <text class="t-xs t-on-warn" x="614" y="163">yazım hatası dahil</text>

      <text class="t-xs t-muted t-start" x="20" y="209">şekli sabitlemek</text>
      <rect class="n" x="158" y="188" width="176" height="48" rx="6" />
      <text class="t-xs" x="246" y="215">gerekmez</text>
      <rect class="n" x="342" y="188" width="176" height="48" rx="6" />
      <text class="t-xs t-mono" x="430" y="207">__slots__</text>
      <text class="t-xs" x="430" y="223">AttributeError</text>
      <rect class="n" x="526" y="188" width="176" height="48" rx="6" />
      <text class="t-xs t-mono" x="614" y="207">Object.seal(this)</text>
      <text class="t-xs" x="614" y="223">katı kipte TypeError</text>
    </svg>
  </DiagramFrame>
</template>
