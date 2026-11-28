<template>
  <DiagramFrame caption="Solda kapsama ilişkisi: ECMAScript dilin çekirdeğidir, JavaScript bu çekirdeğe host API'lerini ekler, TypeScript ise bunların üzerine bir tip sistemi koyar. Sağda yol: .ts dosyası ya tsc ile denetlenip derlenir ya da esbuild, SWC veya Node.js gibi araçlarla yalnızca tiplerinden arındırılır; motor her durumda düz JavaScript çalıştırır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="ts-title ts-desc">
      <title id="ts-title">TypeScript, JavaScript'in üst kümesidir</title>
      <desc id="ts-desc">İç içe üç alan: en içte ECMAScript, onu saran JavaScript, en dışta TypeScript. Sağda .ts kaynak kodun derlenip ya da tipleri silinip .js çıktısına dönüşmesi ve motorda çalışması.</desc>
      <defs>
        <marker id="ts-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="ts-ah-danger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="20" y="20" width="350" height="260" rx="14" />
      <text class="t-lg t-on-info" x="195" y="44">TypeScript</text>
      <text class="t-xs t-on-info" x="195" y="66">type, interface, generics, enum, decorators</text>

      <rect class="n-accent" x="45" y="86" width="300" height="180" rx="12" />
      <text class="t-lg t-on-accent" x="195" y="110">JavaScript</text>
      <text class="t-xs t-on-accent" x="195" y="130">ECMAScript + host API'leri (DOM, Node…)</text>

      <rect class="n-tip" x="70" y="150" width="250" height="100" rx="10" />
      <text class="t-lg t-on-tip" x="195" y="180">ECMAScript</text>
      <text class="t-xs t-on-tip" x="195" y="204">ECMA-262: dilin kendisi</text>
      <text class="t-xs t-mono t-on-tip" x="195" y="226">let, class, Promise, async</text>

      <rect class="n-info" x="430" y="28" width="240" height="46" rx="6" />
      <text class="t-b t-on-info" x="550" y="44">uygulama.ts</text>
      <text class="t-xs t-on-info" x="550" y="62">tipli kaynak kod</text>

      <path class="l" d="M550 74 V128" marker-end="url(#ts-ah)" />
      <text class="t-xs t-end" x="540" y="92">tsc: denetler + dönüştürür</text>
      <text class="t-xs t-muted t-end" x="540" y="110">esbuild, SWC, Node: siler</text>

      <path class="l-danger l-dash" d="M560 98 H600" marker-end="url(#ts-ah-danger)" />
      <rect class="n-danger" x="604" y="86" width="96" height="24" rx="4" />
      <text class="t-xs t-on-danger" x="652" y="98">tip hatası</text>

      <rect class="n-accent" x="430" y="134" width="240" height="46" rx="6" />
      <text class="t-b t-on-accent" x="550" y="150">uygulama.js</text>
      <text class="t-xs t-on-accent" x="550" y="168">tipleri silinmiş düz JavaScript</text>

      <path class="l" d="M550 180 V228" marker-end="url(#ts-ah)" />

      <rect class="n-tip" x="430" y="234" width="240" height="46" rx="6" />
      <text class="t-b t-on-tip" x="550" y="250">JavaScript motoru</text>
      <text class="t-xs t-on-tip" x="550" y="268">tarayıcı, Node.js, Deno, Bun</text>
    </svg>
  </DiagramFrame>
</template>
