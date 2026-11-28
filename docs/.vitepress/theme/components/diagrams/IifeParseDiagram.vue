<template>
  <DiagramFrame caption="Hemen çağrılan fonksiyon ifadesinde (IIFE) parantezin görevi, function sözcüğünü deyimin başından uzaklaştırmaktır. Deyim function ile başlarsa motor bir fonksiyon bildirimi bekler ve sondaki () çağrı sayılmaz. Ok fonksiyonunda ise gövdeden sonra doğrudan () yazılamaz; ok fonksiyonunun tamamı parantez içine alınmalıdır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="e5-title e5-desc">
      <title id="e5-title">IIFE yazımlarının ayrıştırılması</title>
      <desc id="e5-desc">Dört satır. Birinci: function () {…}() deyim function ile başladığı için fonksiyon bildirimi sanılır, SyntaxError verir. İkinci: (function () {…})() deyim parantezle başladığı için içi fonksiyon ifadesi olur ve hemen çağrılır. Üçüncü: () => {…}() ok gövdesinden sonra parantez gelemez, SyntaxError. Dördüncü: (() => {…})() ok fonksiyonu parantez içinde bir değerdir ve hemen çağrılır.</desc>
      <defs>
        <marker id="e5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-plain" x="20" y="16" width="230" height="50" rx="6" />
      <text class="t-sm t-mono" x="135" y="41">function () { … }()</text>
      <path class="l" d="M250 41 H286" marker-end="url(#e5-ah)" />
      <rect class="n" x="290" y="16" width="220" height="50" rx="6" />
      <text class="t-sm t-b" x="400" y="33">Deyim function ile başlıyor</text>
      <text class="t-xs t-muted" x="400" y="51">→ fonksiyon bildirimi beklenir</text>
      <path class="l" d="M510 41 H546" marker-end="url(#e5-ah)" />
      <rect class="n-danger" x="550" y="16" width="150" height="50" rx="6" />
      <text class="t-sm t-b t-on-danger" x="625" y="33">SyntaxError</text>
      <text class="t-xs t-on-danger" x="625" y="51">ad gerekir</text>

      <rect class="n-plain" x="20" y="86" width="230" height="50" rx="6" />
      <text class="t-sm t-mono" x="135" y="111">(function () { … })()</text>
      <path class="l" d="M250 111 H286" marker-end="url(#e5-ah)" />
      <rect class="n" x="290" y="86" width="220" height="50" rx="6" />
      <text class="t-sm t-b" x="400" y="103">Deyim ( ile başlıyor</text>
      <text class="t-xs t-muted" x="400" y="121">→ içi fonksiyon ifadesi olur</text>
      <path class="l" d="M510 111 H546" marker-end="url(#e5-ah)" />
      <rect class="n-tip" x="550" y="86" width="150" height="50" rx="6" />
      <text class="t-sm t-b t-on-tip" x="625" y="103">Hemen çağrılır</text>
      <text class="t-xs t-on-tip" x="625" y="121">() çağrı operatörü</text>

      <rect class="n-plain" x="20" y="156" width="230" height="50" rx="6" />
      <text class="t-sm t-mono" x="135" y="181">() =&gt; { … }()</text>
      <path class="l" d="M250 181 H286" marker-end="url(#e5-ah)" />
      <rect class="n" x="290" y="156" width="220" height="50" rx="6" />
      <text class="t-sm t-b" x="400" y="173">Ok gövdesinden sonra (</text>
      <text class="t-xs t-muted" x="400" y="191">→ ok fonksiyonu burada bitmiştir</text>
      <path class="l" d="M510 181 H546" marker-end="url(#e5-ah)" />
      <rect class="n-danger" x="550" y="156" width="150" height="50" rx="6" />
      <text class="t-sm t-b t-on-danger" x="625" y="173">SyntaxError</text>
      <text class="t-xs t-on-danger" x="625" y="191">beklenmeyen (</text>

      <rect class="n-plain" x="20" y="226" width="230" height="50" rx="6" />
      <text class="t-sm t-mono" x="135" y="251">(() =&gt; { … })()</text>
      <path class="l" d="M250 251 H286" marker-end="url(#e5-ah)" />
      <rect class="n" x="290" y="226" width="220" height="50" rx="6" />
      <text class="t-sm t-b" x="400" y="243">Ok fonksiyonu parantezde</text>
      <text class="t-xs t-muted" x="400" y="261">→ çağrılabilecek bir değer</text>
      <path class="l" d="M510 251 H546" marker-end="url(#e5-ah)" />
      <rect class="n-tip" x="550" y="226" width="150" height="50" rx="6" />
      <text class="t-sm t-b t-on-tip" x="625" y="243">Hemen çağrılır</text>
      <text class="t-xs t-on-tip" x="625" y="261">() çağrı operatörü</text>
    </svg>
  </DiagramFrame>
</template>
