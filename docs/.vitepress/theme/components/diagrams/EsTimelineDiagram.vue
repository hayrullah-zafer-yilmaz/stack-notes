<template>
  <DiagramFrame caption="ECMAScript baskıları, 1997–2026. ES4 hiç yayımlanmadı; ES2015 (ES6) dilin en büyük güncellemesidir ve yıllık sürüm döneminin başlangıcıdır. Noktalar eşit aralıklıdır; ES3 ile ES5 arasında on yıl vardır.">
    <svg viewBox="0 0 720 232" role="img" aria-labelledby="et-title et-desc">
      <title id="et-title">ECMAScript sürümlerinin zaman çizelgesi</title>
      <desc id="et-desc">Yatay bir zaman çizgisi üzerinde ES1 (1997), ES2 (1998), ES3 (1999), iptal edilen ES4, ES5 (2009), ES5.1 (2011) ve 2015'ten 2026'ya kadar her yıl bir baskı gösterilir. ES2015 vurgulanmıştır, ES4 çarpı işaretiyle iptal olarak gösterilir.</desc>

      <rect class="n-ghost" x="20" y="24" width="108" height="30" rx="6" />
      <text class="t-xs t-muted" x="74" y="39">İlk sürümler</text>
      <rect class="n-ghost" x="134" y="24" width="108" height="30" rx="6" />
      <text class="t-xs t-muted" x="188" y="39">ES4 krizi → ES5</text>
      <rect class="n-ghost" x="248" y="24" width="452" height="30" rx="6" />
      <text class="t-xs t-muted" x="474" y="39">Yıllık sürüm dönemi · her yıl Haziran'da yeni baskı</text>

      <path class="l-axis" d="M20 140 H700" />

      <circle class="dot" cx="36" cy="140" r="5" />
      <text class="t-sm t-b" x="36" y="100">ES1</text>
      <text class="t-xs t-muted" x="36" y="116">1997</text>
      <circle class="dot" cx="74" cy="140" r="5" />
      <text class="t-sm t-b" x="74" y="166">ES2</text>
      <text class="t-xs t-muted" x="74" y="182">1998</text>
      <circle class="dot" cx="112" cy="140" r="5" />
      <text class="t-sm t-b" x="112" y="100">ES3</text>
      <text class="t-xs t-muted" x="112" y="116">1999</text>
      <path class="l-danger" d="M144 134 L156 146 M156 134 L144 146" />
      <text class="t-sm t-b t-danger" x="150" y="166">ES4</text>
      <text class="t-xs t-danger" x="150" y="182">iptal</text>
      <circle class="dot" cx="188" cy="140" r="5" />
      <text class="t-sm t-b" x="188" y="100">ES5</text>
      <text class="t-xs t-muted" x="188" y="116">2009</text>
      <circle class="dot" cx="226" cy="140" r="5" />
      <text class="t-sm t-b" x="226" y="166">ES5.1</text>
      <text class="t-xs t-muted" x="226" y="182">2011</text>
      <circle class="dot-accent" cx="264" cy="140" r="7" />
      <text class="t-sm t-b t-accent" x="264" y="100">ES2015</text>
      <text class="t-xs t-accent" x="264" y="116">ES6</text>
      <circle class="dot" cx="302" cy="140" r="5" />
      <text class="t-sm t-b" x="302" y="166">ES2016</text>
      <text class="t-xs t-muted" x="302" y="182">ES7</text>
      <circle class="dot" cx="340" cy="140" r="5" />
      <text class="t-sm t-b" x="340" y="100">ES2017</text>
      <text class="t-xs t-muted" x="340" y="116">8. baskı</text>
      <circle class="dot" cx="378" cy="140" r="5" />
      <text class="t-sm t-b" x="378" y="166">ES2018</text>
      <text class="t-xs t-muted" x="378" y="182">9. baskı</text>
      <circle class="dot" cx="416" cy="140" r="5" />
      <text class="t-sm t-b" x="416" y="100">ES2019</text>
      <text class="t-xs t-muted" x="416" y="116">10.</text>
      <circle class="dot" cx="454" cy="140" r="5" />
      <text class="t-sm t-b" x="454" y="166">ES2020</text>
      <text class="t-xs t-muted" x="454" y="182">11.</text>
      <circle class="dot" cx="492" cy="140" r="5" />
      <text class="t-sm t-b" x="492" y="100">ES2021</text>
      <text class="t-xs t-muted" x="492" y="116">12.</text>
      <circle class="dot" cx="530" cy="140" r="5" />
      <text class="t-sm t-b" x="530" y="166">ES2022</text>
      <text class="t-xs t-muted" x="530" y="182">13.</text>
      <circle class="dot" cx="568" cy="140" r="5" />
      <text class="t-sm t-b" x="568" y="100">ES2023</text>
      <text class="t-xs t-muted" x="568" y="116">14.</text>
      <circle class="dot" cx="606" cy="140" r="5" />
      <text class="t-sm t-b" x="606" y="166">ES2024</text>
      <text class="t-xs t-muted" x="606" y="182">15.</text>
      <circle class="dot" cx="644" cy="140" r="5" />
      <text class="t-sm t-b" x="644" y="100">ES2025</text>
      <text class="t-xs t-muted" x="644" y="116">16.</text>
      <circle class="dot" cx="682" cy="140" r="5" />
      <text class="t-sm t-b" x="682" y="166">ES2026</text>
      <text class="t-xs t-muted" x="682" y="182">17.</text>

      <text class="t-xs t-muted" x="360" y="214">Alt satırdaki sayılar baskı (edition) numarasıdır: ES2026 = 17. baskı</text>
    </svg>
  </DiagramFrame>
</template>
