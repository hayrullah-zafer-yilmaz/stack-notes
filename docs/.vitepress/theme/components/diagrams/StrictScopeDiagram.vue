<template>
  <DiagramFrame caption="Katılığın kapsamı. Solda yönergesiz bir klasik betik: kati fonksiyonu kendi yönergesiyle katı olur ve içindeki ic fonksiyonu bunu kalıtır; ama new Function ile oluşturulan gövde katılığı kalıtmaz. Sınıf gövdeleri yönerge olmadan da katıdır. Sağda bir ES modülü: içindeki her şey her zaman katıdır.">
    <svg viewBox="0 0 720 396" role="img" aria-labelledby="f5-title f5-desc">
      <title id="f5-title">Katı modun kapsamı ve kalıtımı</title>
      <desc id="f5-desc">Solda kesikli çerçeveli, gevşek bir klasik betik. İçinde turuncu gevşek fonksiyonu; yeşil, yönergeli kati fonksiyonu ve onun içinde yeşil ic fonksiyonu ile turuncu new Function gövdesi; en altta yeşil bir sınıf var. Sağda tamamı yeşil bir ES modülü kutusu, içinde katı bir fonksiyon ve katı bir sınıf. Altta yeşil katı, turuncu gevşek anlamına gelen bir gösterge.</desc>

      <rect class="n-ghost" x="20" y="16" width="440" height="330" rx="8" />
      <text class="t-b t-start t-warn" x="36" y="38">Klasik betik, yönerge yok: gevşek</text>

      <rect class="n-warn" x="40" y="56" width="400" height="40" rx="6" />
      <text class="t-sm t-mono t-start t-on-warn" x="56" y="76">function gevsek() { … }</text>
      <text class="t-xs t-b t-end t-on-warn" x="424" y="76">gevşek</text>

      <rect class="n-tip" x="40" y="108" width="400" height="160" rx="6" />
      <text class="t-sm t-mono t-start t-on-tip" x="56" y="128">function kati() { 'use strict'</text>
      <text class="t-xs t-b t-end t-on-tip" x="424" y="128">katı (yönerge)</text>

      <rect class="n-tip" x="60" y="146" width="360" height="40" rx="6" />
      <text class="t-sm t-mono t-start t-on-tip" x="76" y="166">function ic() { … }</text>
      <text class="t-xs t-b t-end t-on-tip" x="404" y="166">katı (kalıtım)</text>

      <rect class="n-tip" x="60" y="194" width="360" height="26" rx="6" />
      <text class="t-xs t-mono t-start t-on-tip" x="76" y="207">const ok = () =&gt; { … }</text>
      <text class="t-xs t-b t-end t-on-tip" x="404" y="207">katı (kalıtım)</text>

      <rect class="n-warn" x="60" y="228" width="360" height="30" rx="6" />
      <text class="t-xs t-mono t-start t-on-warn" x="76" y="243">new Function('return this')</text>
      <text class="t-xs t-b t-end t-on-warn" x="404" y="243">gevşek: kalıtmaz</text>

      <rect class="n-tip" x="40" y="282" width="400" height="44" rx="6" />
      <text class="t-sm t-mono t-start t-on-tip" x="56" y="304">class Sayac { … }</text>
      <text class="t-xs t-b t-end t-on-tip" x="424" y="304">her zaman katı</text>

      <rect class="n-tip" x="480" y="16" width="220" height="330" rx="8" />
      <text class="t-b t-on-tip" x="590" y="38">ES modülü: katı</text>
      <text class="t-xs t-on-tip" x="590" y="58">type="module", .mjs</text>

      <rect class="n-plain" x="496" y="80" width="188" height="40" rx="6" />
      <text class="t-xs t-mono" x="590" y="100">function f() { … }</text>

      <rect class="n-plain" x="496" y="130" width="188" height="40" rx="6" />
      <text class="t-xs t-mono" x="590" y="150">class A { … }</text>

      <rect class="n-plain" x="496" y="180" width="188" height="40" rx="6" />
      <text class="t-xs t-mono" x="590" y="200">üst düzey kod</text>

      <text class="t-xs t-on-tip" x="590" y="262">hepsi katı;</text>
      <text class="t-xs t-on-tip" x="590" y="280">'use strict' yazmak</text>
      <text class="t-xs t-on-tip" x="590" y="298">zararsız ama gereksiz</text>

      <rect class="n-tip" x="20" y="364" width="14" height="14" rx="3" />
      <text class="t-sm t-start" x="42" y="371">katı mod kodu</text>
      <rect class="n-warn" x="160" y="364" width="14" height="14" rx="3" />
      <text class="t-sm t-start" x="182" y="371">gevşek kod</text>
      <text class="t-sm t-start t-muted" x="300" y="371">Katılık içeri kalıtılır, dışarı sızmaz, kapatılamaz.</text>
    </svg>
  </DiagramFrame>
</template>
