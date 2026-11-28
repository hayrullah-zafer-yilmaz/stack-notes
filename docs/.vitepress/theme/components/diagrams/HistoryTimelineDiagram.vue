<template>
  <DiagramFrame caption="JavaScript'in 1995'ten 2026'ya kilometre taşları. Sağdaki sütun dönemleri gösterir; dolu noktalar dilin yönünü değiştiren olaylardır.">
    <svg viewBox="0 0 720 608" role="img" aria-labelledby="ht-title ht-desc">
      <title id="ht-title">JavaScript zaman çizelgesi, 1995–2026</title>
      <desc id="ht-desc">Dikey zaman çizelgesi: 1995 Mocha, LiveScript ve JavaScript; 1996 JScript; 1997 ECMA-262; 1999 ES3; 2004 Firefox ve Gmail; 2005 Ajax; 2006 jQuery; 2008 Chrome ve V8, ES4 iptali; 2009 ES5 ve Node.js; 2010 npm; 2012 TypeScript; 2013 React; 2014 HTML5 ve Vue.js; 2015 ES2015; 2017 async/await ve WebAssembly; 2020 Deno 1.0; 2023 Bun 1.0; 2026 ES2026. Dört dönem: doğuş, durgunluk ve Ajax, performans ve sunucu, modern dönem.</desc>

      <path class="l-axis" d="M110 28 V592" />

      <rect class="n-accent" x="568" y="22" width="132" height="122" rx="6" />
      <text class="t-sm t-b t-on-accent" x="634" y="72">Doğuş</text>
      <text class="t-xs t-on-accent" x="634" y="92">1995–1999</text>

      <rect class="n" x="568" y="150" width="132" height="90" rx="6" />
      <text class="t-sm t-b" x="634" y="186">Durgunluk ve Ajax</text>
      <text class="t-xs t-muted" x="634" y="206">2000–2007</text>

      <rect class="n-info" x="568" y="246" width="132" height="186" rx="6" />
      <text class="t-sm t-b t-on-info" x="634" y="330">Performans</text>
      <text class="t-sm t-b t-on-info" x="634" y="348">ve sunucu</text>
      <text class="t-xs t-on-info" x="634" y="368">2008–2014</text>

      <rect class="n-tip" x="568" y="438" width="132" height="156" rx="6" />
      <text class="t-sm t-b t-on-tip" x="634" y="506">Modern dönem</text>
      <text class="t-xs t-on-tip" x="634" y="526">2015–bugün</text>

      <text class="t-sm t-b t-end" x="92" y="40">1995</text>
      <circle class="dot-accent" cx="110" cy="40" r="6" />
      <text class="t-sm t-start t-b" x="130" y="40">Mocha → LiveScript → JavaScript (Netscape, Brendan Eich)</text>

      <text class="t-sm t-b t-end" x="92" y="72">1996</text>
      <circle class="dot" cx="110" cy="72" r="5" />
      <text class="t-sm t-start" x="130" y="72">Microsoft JScript (IE 3.0); Netscape dili Ecma'ya sunar</text>

      <text class="t-sm t-b t-end" x="92" y="104">1997</text>
      <circle class="dot-accent" cx="110" cy="104" r="6" />
      <text class="t-sm t-start t-b" x="130" y="104">ECMA-262 1. baskı (ES1) yayımlanır</text>

      <text class="t-sm t-b t-end" x="92" y="136">1999</text>
      <circle class="dot" cx="110" cy="136" r="5" />
      <text class="t-sm t-start" x="130" y="136">ES3: düzenli ifadeler, try/catch</text>

      <text class="t-sm t-b t-end" x="92" y="168">2004</text>
      <circle class="dot" cx="110" cy="168" r="5" />
      <text class="t-sm t-start" x="130" y="168">Firefox 1.0 ve Gmail</text>

      <text class="t-sm t-b t-end" x="92" y="200">2005</text>
      <circle class="dot" cx="110" cy="200" r="5" />
      <text class="t-sm t-start" x="130" y="200">"Ajax" terimi; XMLHttpRequest yaygınlaşır</text>

      <text class="t-sm t-b t-end" x="92" y="232">2006</text>
      <circle class="dot" cx="110" cy="232" r="5" />
      <text class="t-sm t-start" x="130" y="232">jQuery</text>

      <text class="t-sm t-b t-end" x="92" y="264">2008</text>
      <circle class="dot-accent" cx="110" cy="264" r="6" />
      <text class="t-sm t-start t-b" x="130" y="264">Chrome ve V8: JIT dönemi; ES4 iptal edilir</text>

      <text class="t-sm t-b t-end" x="92" y="296">2009</text>
      <circle class="dot-accent" cx="110" cy="296" r="6" />
      <text class="t-sm t-start t-b" x="130" y="296">ES5 ve Node.js</text>

      <text class="t-sm t-b t-end" x="92" y="328">2010</text>
      <circle class="dot" cx="110" cy="328" r="5" />
      <text class="t-sm t-start" x="130" y="328">npm paket yöneticisi</text>

      <text class="t-sm t-b t-end" x="92" y="360">2012</text>
      <circle class="dot" cx="110" cy="360" r="5" />
      <text class="t-sm t-start" x="130" y="360">TypeScript</text>

      <text class="t-sm t-b t-end" x="92" y="392">2013</text>
      <circle class="dot" cx="110" cy="392" r="5" />
      <text class="t-sm t-start" x="130" y="392">React</text>

      <text class="t-sm t-b t-end" x="92" y="456">2015</text>
      <circle class="dot-accent" cx="110" cy="456" r="6" />
      <text class="t-sm t-start t-b" x="130" y="456">ES2015 (ES6); yıllık sürüm dönemi başlar</text>

      <text class="t-sm t-b t-end" x="92" y="488">2017</text>
      <circle class="dot" cx="110" cy="488" r="5" />
      <text class="t-sm t-start" x="130" y="488">async/await (ES2017) ve WebAssembly</text>

      <text class="t-sm t-b t-end" x="92" y="520">2020</text>
      <circle class="dot" cx="110" cy="520" r="5" />
      <text class="t-sm t-start" x="130" y="520">Deno 1.0; Chromium tabanlı Edge</text>

      <text class="t-sm t-b t-end" x="92" y="552">2023</text>
      <circle class="dot" cx="110" cy="552" r="5" />
      <text class="t-sm t-start" x="130" y="552">Bun 1.0</text>

      <text class="t-sm t-b t-end" x="92" y="584">2026</text>
      <circle class="dot-accent" cx="110" cy="584" r="6" />
      <text class="t-sm t-start t-b" x="130" y="584">ES2026 (17. baskı)</text>

      <text class="t-sm t-b t-end" x="92" y="424">2014</text>
      <circle class="dot" cx="110" cy="424" r="5" />
      <text class="t-sm t-start" x="130" y="424">HTML5 W3C önerisi olur; Vue.js</text>
    </svg>
  </DiagramFrame>
</template>
