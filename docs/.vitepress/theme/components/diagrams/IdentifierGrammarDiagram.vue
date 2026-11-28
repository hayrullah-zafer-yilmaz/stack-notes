<template>
  <DiagramFrame caption="Bir tanımlayıcı soldan sağa okunur. İlk karakter bir Unicode harfi (ID_Start), $, _ ya da bunlardan birine çözülen bir \u kaçışı olmalıdır. Sonraki karakterlerde bunlara ek olarak rakamlar ve birleşen işaretler (ID_Continue) de kullanılabilir. Rakamla başlayan, boşluk, tire, @, % gibi karakterler içeren ya da ayrılmış bir sözcükle birebir aynı olan adlar geçersizdir.">
    <svg viewBox="0 0 720 372" role="img" aria-labelledby="b1-title b1-desc">
      <title id="b1-title">Tanımlayıcının yazım kuralı</title>
      <desc id="b1-desc">Soldan sağa iki kutu grubu. Birinci grup ilk karakter için dört seçenek gösterir: Unicode harfi, dolar işareti, alt çizgi ve \u kaçışı. İkinci grup sonraki karakterler için dört seçenek gösterir: ilk karakterde izin verilen her şey, rakamlar, birleşen işaretler ve \u kaçışı; bu gruptan bir geri dönüş oku tekrar edilebildiğini gösterir. Altta geçerli ve geçersiz ad örnekleri sıralanır.</desc>
      <defs>
        <marker id="b1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="b1-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="170" y="20">1. İlk karakter (tam bir tane)</text>
      <text class="t-sm t-b" x="530" y="20">2. Sonraki karakterler (sıfır ya da daha çok)</text>

      <rect class="n-ghost" x="40" y="36" width="260" height="196" rx="8" />

      <rect class="n-accent" x="56" y="48" width="228" height="38" rx="6" />
      <text class="t-sm t-b t-on-accent" x="170" y="61">Unicode harfi (ID_Start)</text>
      <text class="t-xs t-on-accent" x="170" y="77">a–z A–Z ç ş ı é 名 Ⅻ …</text>

      <rect class="n" x="56" y="94" width="228" height="38" rx="6" />
      <text class="t-sm t-b" x="170" y="107">$</text>
      <text class="t-xs t-muted" x="170" y="123">dolar işareti</text>

      <rect class="n" x="56" y="140" width="228" height="38" rx="6" />
      <text class="t-sm t-b" x="170" y="153">_</text>
      <text class="t-xs t-muted" x="170" y="169">alt çizgi</text>

      <rect class="n" x="56" y="186" width="228" height="38" rx="6" />
      <text class="t-sm t-b t-mono" x="170" y="199">\u0061  \u{61}</text>
      <text class="t-xs t-muted" x="170" y="215">bunlardan birine çözülen kaçış</text>

      <rect class="n-ghost" x="380" y="36" width="300" height="196" rx="8" />

      <rect class="n-accent" x="396" y="48" width="268" height="38" rx="6" />
      <text class="t-sm t-b t-on-accent" x="530" y="61">İlk karakterde geçerli her şey</text>
      <text class="t-xs t-on-accent" x="530" y="77">harfler, $ ve _</text>

      <rect class="n-tip" x="396" y="94" width="268" height="38" rx="6" />
      <text class="t-sm t-b t-on-tip" x="530" y="107">Rakamlar (ID_Continue)</text>
      <text class="t-xs t-on-tip" x="530" y="123">0–9 ve ٣ gibi başka yazıların rakamları</text>

      <rect class="n" x="396" y="140" width="268" height="38" rx="6" />
      <text class="t-sm t-b" x="530" y="153">Birleşen işaretler ve bağlayıcılar</text>
      <text class="t-xs t-muted" x="530" y="169">ör. U+0301 vurgu işareti, ZWNJ, ZWJ</text>

      <rect class="n" x="396" y="186" width="268" height="38" rx="6" />
      <text class="t-sm t-b t-mono" x="530" y="199">\u0031  \u{31}</text>
      <text class="t-xs t-muted" x="530" y="215">bunlardan birine çözülen kaçış</text>

      <circle class="dot" cx="16" cy="134" r="5" />
      <path class="l" d="M21 134 H37" marker-end="url(#b1-ah)" />
      <path class="l" d="M300 134 H377" marker-end="url(#b1-ah)" />
      <path class="l" d="M680 134 H712" marker-end="url(#b1-ah)" />
      <path class="l-accent l-dash" d="M694 134 V252 H360 V140 H374" marker-end="url(#b1-ah-accent)" />
      <text class="t-xs t-accent" x="527" y="264">her yeni karakter için tekrar</text>

      <text class="t-sm t-b t-tip t-start" x="20" y="302">Geçerli</text>
      <rect class="n-tip" x="120" y="288" width="90" height="28" rx="5" />
      <text class="t-sm t-mono t-on-tip" x="165" y="302">toplam</text>
      <rect class="n-tip" x="218" y="288" width="90" height="28" rx="5" />
      <text class="t-sm t-mono t-on-tip" x="263" y="302">$el</text>
      <rect class="n-tip" x="316" y="288" width="90" height="28" rx="5" />
      <text class="t-sm t-mono t-on-tip" x="361" y="302">_gizli</text>
      <rect class="n-tip" x="414" y="288" width="90" height="28" rx="5" />
      <text class="t-sm t-mono t-on-tip" x="459" y="302">kullanici2</text>
      <rect class="n-tip" x="512" y="288" width="90" height="28" rx="5" />
      <text class="t-sm t-mono t-on-tip" x="557" y="302">şehir</text>
      <rect class="n-tip" x="610" y="288" width="90" height="28" rx="5" />
      <text class="t-sm t-mono t-on-tip" x="655" y="302">MAKS_DENEME</text>

      <text class="t-sm t-b t-danger t-start" x="20" y="346">Geçersiz</text>
      <rect class="n-danger" x="120" y="332" width="90" height="28" rx="5" />
      <text class="t-sm t-mono t-on-danger" x="165" y="346">2kat</text>
      <rect class="n-danger" x="218" y="332" width="90" height="28" rx="5" />
      <text class="t-sm t-mono t-on-danger" x="263" y="346">ad-soyad</text>
      <rect class="n-danger" x="316" y="332" width="90" height="28" rx="5" />
      <text class="t-sm t-mono t-on-danger" x="361" y="346">ad soyad</text>
      <rect class="n-danger" x="414" y="332" width="90" height="28" rx="5" />
      <text class="t-sm t-mono t-on-danger" x="459" y="346">e@posta</text>
      <rect class="n-danger" x="512" y="332" width="90" height="28" rx="5" />
      <text class="t-sm t-mono t-on-danger" x="557" y="346">oran%</text>
      <rect class="n-danger" x="610" y="332" width="90" height="28" rx="5" />
      <text class="t-sm t-mono t-on-danger" x="655" y="346">class</text>
    </svg>
  </DiagramFrame>
</template>
