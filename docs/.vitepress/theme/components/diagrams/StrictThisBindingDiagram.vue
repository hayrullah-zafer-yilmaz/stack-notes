<template>
  <DiagramFrame caption="Bir fonksiyon çağrılırken this için verilen değerin (v) ne olacağına karar veren akış. Katı modda v'ye hiç dokunulmaz. Gevşek modda iki düzeltme yapılır: undefined ve null yerine küresel nesne konur, ilkel değerler sarmalayıcı nesneye çevrilir.">
    <svg viewBox="0 0 720 440" role="img" aria-labelledby="f3-title f3-desc">
      <title id="f3-title">Katı ve gevşek modda this değerinin belirlenmesi</title>
      <desc id="f3-desc">Akış şeması. Çağrıda this için bir v değeri verilir. İlk karar: fonksiyon katı modda mı? Evetse this doğrudan v olur. Hayırsa ikinci karar: v undefined ya da null mı? Evetse this globalThis olur. Hayırsa üçüncü karar: v ilkel mi? Evetse this Object(v), yani sarmalayıcı nesne olur. Hayırsa this v olur.</desc>
      <defs>
        <marker id="f3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="20" y="16" width="440" height="56" rx="6" />
      <text class="t-b t-on-accent" x="240" y="36">Çağrı: this için verilen değer v</text>
      <text class="t-xs t-mono t-on-accent" x="240" y="56">f() → v = undefined · f.call(5) → v = 5</text>

      <path class="l" d="M140 72 V102" marker-end="url(#f3-ah)" />

      <rect class="n-strong" x="20" y="106" width="240" height="48" rx="6" />
      <text class="t" x="140" y="130">Fonksiyon katı modda mı?</text>
      <path class="l" d="M260 130 H456" marker-end="url(#f3-ah)" />
      <text class="t-sm t-tip t-b" x="358" y="118">evet</text>

      <rect class="n-tip" x="460" y="106" width="240" height="48" rx="6" />
      <text class="t-b t-mono t-on-tip" x="580" y="122">this = v</text>
      <text class="t-xs t-on-tip" x="580" y="141">dokunulmaz: undefined, null, 5</text>

      <path class="l" d="M140 154 V192" marker-end="url(#f3-ah)" />
      <text class="t-sm t-muted t-start" x="150" y="174">hayır (gevşek mod)</text>

      <rect class="n-strong" x="20" y="196" width="240" height="48" rx="6" />
      <text class="t" x="140" y="220">v undefined ya da null mı?</text>
      <path class="l" d="M260 220 H456" marker-end="url(#f3-ah)" />
      <text class="t-sm t-warn t-b" x="358" y="208">evet</text>

      <rect class="n-warn" x="460" y="196" width="240" height="48" rx="6" />
      <text class="t-b t-mono t-on-warn" x="580" y="212">this = globalThis</text>
      <text class="t-xs t-on-warn" x="580" y="231">tarayıcıda window</text>

      <path class="l" d="M140 244 V282" marker-end="url(#f3-ah)" />
      <text class="t-sm t-muted t-start" x="150" y="264">hayır</text>

      <rect class="n-strong" x="20" y="286" width="240" height="48" rx="6" />
      <text class="t" x="140" y="310">v ilkel bir değer mi?</text>
      <path class="l" d="M260 310 H456" marker-end="url(#f3-ah)" />
      <text class="t-sm t-warn t-b" x="358" y="298">evet</text>

      <rect class="n-warn" x="460" y="286" width="240" height="48" rx="6" />
      <text class="t-b t-mono t-on-warn" x="580" y="302">this = Object(v)</text>
      <text class="t-xs t-on-warn" x="580" y="321">5 → Number nesnesi</text>

      <path class="l" d="M140 334 V372" marker-end="url(#f3-ah)" />
      <text class="t-sm t-muted t-start" x="150" y="354">hayır (v bir nesne)</text>

      <rect class="n" x="20" y="376" width="240" height="48" rx="6" />
      <text class="t-b t-mono" x="140" y="392">this = v</text>
      <text class="t-xs t-muted" x="140" y="411">nesne olduğu gibi kalır</text>

      <text class="t-xs t-warn" x="580" y="265">↑ gevşek modun iki düzeltmesi ↓</text>
    </svg>
  </DiagramFrame>
</template>
