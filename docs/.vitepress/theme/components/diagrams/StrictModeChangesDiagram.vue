<template>
  <DiagramFrame caption="Aynı kod iki modda: gevşek modda (turuncu) hatalı işlemler sessizce geçer ya da beklenmedik bir sonuç üretir; katı modda (yeşil) aynı işlem bir hata fırlatır ya da daha sade bir anlam kazanır. İlk beş satırdaki hatalar çalışma anında, sonraki üç satırdakiler ayrıştırma anında ortaya çıkar.">
    <svg viewBox="0 0 720 428" role="img" aria-labelledby="f2-title f2-desc">
      <title id="f2-title">Gevşek mod ve katı mod karşılaştırması</title>
      <desc id="f2-desc">Üç sütunlu tablo: kod, gevşek moddaki sonuç ve katı moddaki sonuç. toplm = 10 gevşekte küresel değişken oluşturur, katıda ReferenceError. undefined = 42, dondurulmuş nesneye yazma ve ilkel değere özellik ekleme gevşekte yok sayılır, katıda TypeError. delete Object.prototype gevşekte false döner, katıda TypeError. with, 010 ve yinelenen parametre gevşekte çalışır, katıda SyntaxError. Düz çağrıda this gevşekte globalThis, katıda undefined olur.</desc>
      <defs>
        <marker id="f2-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b" x="140" y="20">Kod</text>
      <text class="t-b t-warn" x="380" y="20">Gevşek mod</text>
      <text class="t-b t-tip" x="600" y="20">Katı mod</text>

      <rect class="n-plain" x="20" y="40" width="240" height="36" rx="6" />
      <text class="t-sm t-mono" x="140" y="58">toplm = 10</text>
      <rect class="n-warn" x="280" y="40" width="200" height="36" rx="6" />
      <text class="t-sm t-on-warn" x="380" y="58">küresel değişken oluşur</text>
      <path class="l l-thin" d="M482 58 H496" marker-end="url(#f2-ah)" />
      <rect class="n-tip" x="500" y="40" width="200" height="36" rx="6" />
      <text class="t-sm t-b t-mono t-on-tip" x="600" y="58">ReferenceError</text>

      <rect class="n-plain" x="20" y="84" width="240" height="36" rx="6" />
      <text class="t-sm t-mono" x="140" y="102">undefined = 42</text>
      <rect class="n-warn" x="280" y="84" width="200" height="36" rx="6" />
      <text class="t-sm t-on-warn" x="380" y="102">sessizce yok sayılır</text>
      <path class="l l-thin" d="M482 102 H496" marker-end="url(#f2-ah)" />
      <rect class="n-tip" x="500" y="84" width="200" height="36" rx="6" />
      <text class="t-sm t-b t-mono t-on-tip" x="600" y="102">TypeError</text>

      <rect class="n-plain" x="20" y="128" width="240" height="36" rx="6" />
      <text class="t-sm t-mono" x="140" y="146">donmus.yeni = 1</text>
      <rect class="n-warn" x="280" y="128" width="200" height="36" rx="6" />
      <text class="t-sm t-on-warn" x="380" y="146">sessizce yok sayılır</text>
      <path class="l l-thin" d="M482 146 H496" marker-end="url(#f2-ah)" />
      <rect class="n-tip" x="500" y="128" width="200" height="36" rx="6" />
      <text class="t-sm t-b t-mono t-on-tip" x="600" y="146">TypeError</text>

      <rect class="n-plain" x="20" y="172" width="240" height="36" rx="6" />
      <text class="t-sm t-mono" x="140" y="190">'abc'.renk = 'mavi'</text>
      <rect class="n-warn" x="280" y="172" width="200" height="36" rx="6" />
      <text class="t-sm t-on-warn" x="380" y="190">sessizce yok sayılır</text>
      <path class="l l-thin" d="M482 190 H496" marker-end="url(#f2-ah)" />
      <rect class="n-tip" x="500" y="172" width="200" height="36" rx="6" />
      <text class="t-sm t-b t-mono t-on-tip" x="600" y="190">TypeError</text>

      <rect class="n-plain" x="20" y="216" width="240" height="36" rx="6" />
      <text class="t-sm t-mono" x="140" y="234">delete Object.prototype</text>
      <rect class="n-warn" x="280" y="216" width="200" height="36" rx="6" />
      <text class="t-sm t-on-warn" x="380" y="234">false döner</text>
      <path class="l l-thin" d="M482 234 H496" marker-end="url(#f2-ah)" />
      <rect class="n-tip" x="500" y="216" width="200" height="36" rx="6" />
      <text class="t-sm t-b t-mono t-on-tip" x="600" y="234">TypeError</text>

      <path class="l-axis l-dash" d="M20 266 H700" />
      <text class="t-xs t-muted t-end" x="700" y="278">ayrıştırma anında yakalananlar</text>

      <rect class="n-plain" x="20" y="288" width="240" height="36" rx="6" />
      <text class="t-sm t-mono" x="140" y="306">with (nokta) { … }</text>
      <rect class="n-warn" x="280" y="288" width="200" height="36" rx="6" />
      <text class="t-sm t-on-warn" x="380" y="306">çalışır, adlar belirsiz</text>
      <path class="l l-thin" d="M482 306 H496" marker-end="url(#f2-ah)" />
      <rect class="n-tip" x="500" y="288" width="200" height="36" rx="6" />
      <text class="t-sm t-b t-mono t-on-tip" x="600" y="306">SyntaxError</text>

      <rect class="n-plain" x="20" y="332" width="240" height="36" rx="6" />
      <text class="t-sm t-mono" x="140" y="350">010 · function f(a, a)</text>
      <rect class="n-warn" x="280" y="332" width="200" height="36" rx="6" />
      <text class="t-sm t-on-warn" x="380" y="350">8 · sonuncu a kazanır</text>
      <path class="l l-thin" d="M482 350 H496" marker-end="url(#f2-ah)" />
      <rect class="n-tip" x="500" y="332" width="200" height="36" rx="6" />
      <text class="t-sm t-b t-mono t-on-tip" x="600" y="350">SyntaxError</text>

      <path class="l-axis l-dash" d="M20 382 H700" />

      <rect class="n-plain" x="20" y="388" width="240" height="36" rx="6" />
      <text class="t-sm t-mono" x="140" y="406">this (düz çağrı: f())</text>
      <rect class="n-warn" x="280" y="388" width="200" height="36" rx="6" />
      <text class="t-sm t-mono t-on-warn" x="380" y="406">globalThis</text>
      <path class="l l-thin" d="M482 406 H496" marker-end="url(#f2-ah)" />
      <rect class="n-tip" x="500" y="388" width="200" height="36" rx="6" />
      <text class="t-sm t-b t-mono t-on-tip" x="600" y="406">undefined</text>
    </svg>
  </DiagramFrame>
</template>
