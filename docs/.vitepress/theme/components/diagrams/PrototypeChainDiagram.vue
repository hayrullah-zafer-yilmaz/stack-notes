<template>
  <DiagramFrame caption="Prototip zinciri. karabas.sesVer() çağrıldığında motor özelliği önce nesnenin kendisinde, bulamazsa [[Prototype]] bağlantısını izleyerek sırayla Kopek.prototype, Hayvan.prototype ve Object.prototype üzerinde arar. Zincir null ile biter.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="pc-title pc-desc">
      <title id="pc-title">Prototip zinciri örneği</title>
      <desc id="pc-desc">Soldan sağa dört kutu ve null: karabas nesnesi (ad), Kopek.prototype (havla), Hayvan.prototype (sesVer), Object.prototype (toString, hasOwnProperty), en sonda null. Kutular [[Prototype]] oklarıyla bağlıdır.</desc>
      <defs>
        <marker id="pc-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="pc-ah-muted" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="16" y="40" width="140" height="120" rx="6" />
      <text class="t-b t-on-accent" x="86" y="62">karabas</text>
      <text class="t-xs t-on-accent" x="86" y="80">(nesnenin kendisi)</text>
      <text class="t-sm t-mono t-start t-on-accent" x="30" y="120">ad: 'Karabaş'</text>

      <rect class="n" x="190" y="40" width="140" height="120" rx="6" />
      <text class="t-b" x="260" y="62">Kopek.prototype</text>
      <text class="t-sm t-mono t-start" x="204" y="110">havla()</text>
      <text class="t-sm t-mono t-start t-muted" x="204" y="132">constructor</text>

      <rect class="n" x="364" y="40" width="140" height="120" rx="6" />
      <text class="t-b" x="434" y="62">Hayvan.prototype</text>
      <text class="t-sm t-mono t-start t-tip" x="378" y="110">sesVer() ✓</text>
      <text class="t-sm t-mono t-start t-muted" x="378" y="132">constructor</text>

      <rect class="n-strong" x="538" y="40" width="140" height="120" rx="6" />
      <text class="t-b" x="608" y="62">Object.prototype</text>
      <text class="t-sm t-mono t-start" x="552" y="100">toString()</text>
      <text class="t-sm t-mono t-start" x="552" y="120">hasOwnProperty()</text>
      <text class="t-sm t-mono t-start" x="552" y="140">valueOf() …</text>

      <path class="l-accent" d="M156 100 H188" marker-end="url(#pc-ah)" />
      <path class="l-accent" d="M330 100 H362" marker-end="url(#pc-ah)" />
      <path class="l" d="M504 100 H536" marker-end="url(#pc-ah-muted)" />
      <path class="l l-dash" d="M608 160 V200" marker-end="url(#pc-ah-muted)" />
      <text class="t-b t-mono t-muted" x="608" y="220">null</text>

      <text class="t-xs t-muted" x="172" y="182">[[Prototype]]</text>
      <text class="t-xs t-muted" x="346" y="182">[[Prototype]]</text>
      <text class="t-xs t-muted" x="520" y="182">[[Prototype]]</text>

      <text class="t-sm t-start" x="16" y="222">karabas.sesVer() → 1) karabas ✗ 2) Kopek.prototype ✗ 3) Hayvan.prototype ✓</text>
    </svg>
  </DiagramFrame>
</template>
