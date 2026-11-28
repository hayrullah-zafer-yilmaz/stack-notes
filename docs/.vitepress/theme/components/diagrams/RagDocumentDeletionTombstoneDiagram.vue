<template>
  <DiagramFrame caption="Hat düzeyinde mezar taşı. masraf.md zaman 300'de silinince her kopyadan temizlenir ve defterde yalnızca belge kimliği ile silme zamanı kalır. Sonradan eski bir anlık görüntüden zaman 100'lü sürüm gelirse süzgeç onu atlar; zaman 400'de aynı adla yeni bir belge oluşturulursa yazılır. Değerler sayfadaki kodun çıktısıyla aynıdır.">
    <svg viewBox="0 0 720 230" role="img" aria-labelledby="r06p-title r06p-desc">
      <title id="r06p-title">Mezar taşı silinen belgenin geri dönmesini önler</title>
      <desc id="r06p-desc">Yatay bir zaman ekseni üzerinde dört olay. Zaman 100: belge yazıldı, indekste 2 parça. Zaman 300: belge silindi, her kopyadan temizlendi ve mezar taşı 300 bırakıldı. Daha sonra eski bir görüntüden zaman 100'lü sürüm geldi; 100, 300'den büyük olmadığı için atlandı. Son olarak zaman 400'lü yeni bir belge geldi; 400, 300'den büyük olduğu için yazıldı.</desc>

      <text class="t-xs t-b" x="110" y="20">zaman 100</text>
      <text class="t-xs t-muted" x="110" y="36">belge yazıldı</text>
      <text class="t-xs t-b" x="280" y="20">zaman 300</text>
      <text class="t-xs t-muted" x="280" y="36">belge silindi</text>
      <text class="t-xs t-b" x="450" y="20">sonra: eski görüntü</text>
      <text class="t-xs t-muted" x="450" y="36">içindeki sürüm: 100</text>
      <text class="t-xs t-b" x="620" y="20">sonra: yeni belge</text>
      <text class="t-xs t-muted" x="620" y="36">sürüm: 400</text>

      <path class="l-axis" d="M30 56 H700" />
      <circle class="n-plain" cx="110" cy="56" r="6" />
      <circle class="n-danger" cx="280" cy="56" r="6" />
      <circle class="n-warn" cx="450" cy="56" r="6" />
      <circle class="n-info" cx="620" cy="56" r="6" />

      <rect class="n-plain" x="35" y="80" width="150" height="48" rx="6" />
      <text class="t-xs" x="110" y="98">indekste 2 parça</text>
      <text class="t-xs t-muted" x="110" y="114">defterde kayıt</text>
      <rect class="n-danger" x="205" y="80" width="150" height="48" rx="6" />
      <text class="t-xs t-on-danger" x="280" y="98">her kopyadan silindi</text>
      <text class="t-xs t-b t-on-danger" x="280" y="114">mezar taşı: 300</text>
      <rect class="n-tip" x="375" y="80" width="150" height="48" rx="6" />
      <text class="t-xs t-on-tip" x="450" y="98">100 ≤ 300</text>
      <text class="t-xs t-b t-on-tip" x="450" y="114">atlandı, sonuç boş</text>
      <rect class="n-info" x="545" y="80" width="150" height="48" rx="6" />
      <text class="t-xs t-on-info" x="620" y="98">400 &gt; 300</text>
      <text class="t-xs t-b t-on-info" x="620" y="114">yazıldı: 1 parça</text>

      <path class="l l-thin l-dash" d="M30 150 H700" />
      <text class="t-xs t-start" x="30" y="174">mezar taşı yalnızca belge kimliği ve silme zamanıdır; silinen içeriği taşımaz</text>
      <text class="t-xs t-muted t-start" x="30" y="198">eski görüntü: yeniden indekslemede anlık görüntü, gecikmiş bir olay ya da geri yüklenen bir yedek olabilir</text>
    </svg>
  </DiagramFrame>
</template>
