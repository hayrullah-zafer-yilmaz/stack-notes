<template>
  <DiagramFrame caption="Bir düzenli ifadeyi string'den kurduğunuzda ters eğik çizgi iki ayrı çözümleyiciden geçer. Önce JavaScript'in string kuralları bir kat kaçışı tüketir, sonra kalan metin düzenli ifade motoruna desen olarak verilir. Tek ters eğik çizgi ilk katta kaybolduğu için \d deseni motora hiç ulaşmaz. Düzenli ifade değişmezi (/…/) string katmanını atlar.">
    <svg viewBox="0 0 720 262" role="img" aria-labelledby="e10-title e10-desc">
      <title id="e10-title">Düzenli ifadede iki kat kaçış</title>
      <desc id="e10-desc">Üç satır, üç sütun: kaynak kod, string değeri, desenin anlamı. Birinci satır: new RegExp('\d+') string değeri d+ olur, desen bir ya da daha çok d harfi arar; yanlış. İkinci satır: new RegExp('\\d+') string değeri \d+ olur, desen bir ya da daha çok rakam arar; doğru. Üçüncü satır: /\d+/ değişmezinde string katmanı yoktur, desen bir ya da daha çok rakam arar.</desc>
      <defs>
        <marker id="e10-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-muted" x="130" y="26">1. Kaynak kod</text>
      <text class="t-sm t-b t-muted" x="360" y="26">2. String değeri</text>
      <text class="t-sm t-b t-muted" x="590" y="26">3. Desenin anlamı</text>

      <rect class="n-plain" x="20" y="44" width="220" height="56" rx="6" />
      <text class="t-sm t-mono" x="130" y="72">new RegExp('\d+')</text>
      <path class="l" d="M240 72 H266" marker-end="url(#e10-ah)" />
      <rect class="n" x="270" y="44" width="180" height="56" rx="6" />
      <text class="t t-mono t-b" x="360" y="64">d+</text>
      <text class="t-xs t-muted" x="360" y="84">\d tanınmadı → d</text>
      <path class="l" d="M450 72 H476" marker-end="url(#e10-ah)" />
      <rect class="n-danger" x="480" y="44" width="220" height="56" rx="6" />
      <text class="t-sm t-b t-on-danger" x="590" y="64">bir ya da çok “d” harfi</text>
      <text class="t-xs t-on-danger" x="590" y="84">'123' ile eşleşmez</text>

      <rect class="n-plain" x="20" y="116" width="220" height="56" rx="6" />
      <text class="t-sm t-mono" x="130" y="144">new RegExp('\\d+')</text>
      <path class="l" d="M240 144 H266" marker-end="url(#e10-ah)" />
      <rect class="n" x="270" y="116" width="180" height="56" rx="6" />
      <text class="t t-mono t-b" x="360" y="136">\d+</text>
      <text class="t-xs t-muted" x="360" y="156">\\ → tek \</text>
      <path class="l" d="M450 144 H476" marker-end="url(#e10-ah)" />
      <rect class="n-tip" x="480" y="116" width="220" height="56" rx="6" />
      <text class="t-sm t-b t-on-tip" x="590" y="136">bir ya da çok rakam</text>
      <text class="t-xs t-on-tip" x="590" y="156">'123' ile eşleşir</text>

      <rect class="n-plain" x="20" y="188" width="220" height="56" rx="6" />
      <text class="t-sm t-mono" x="130" y="216">/\d+/</text>
      <path class="l l-dash" d="M240 216 H266" marker-end="url(#e10-ah)" />
      <rect class="n-ghost" x="270" y="188" width="180" height="56" rx="6" />
      <text class="t-sm t-muted" x="360" y="208">string katmanı yok</text>
      <text class="t-xs t-muted" x="360" y="228">desen doğrudan okunur</text>
      <path class="l l-dash" d="M450 216 H476" marker-end="url(#e10-ah)" />
      <rect class="n-tip" x="480" y="188" width="220" height="56" rx="6" />
      <text class="t-sm t-b t-on-tip" x="590" y="208">bir ya da çok rakam</text>
      <text class="t-xs t-on-tip" x="590" y="228">'123' ile eşleşir</text>
    </svg>
  </DiagramFrame>
</template>
