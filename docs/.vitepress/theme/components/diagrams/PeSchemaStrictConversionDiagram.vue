<template>
  <DiagramFrame caption="Gevşek bir şemayı OpenAI'nin katı moduna (2026 belgeleri) uygun hale getirmek. İsteğe bağlı alanlar zorunlu yapılır ve tiplerine null eklenir, böylece model bilgi yoksa null yazabilir. Her nesneye additionalProperties false konur. allOf gibi desteklenmeyen anahtar kelimeler otomatik çevrilemez; şemayı elle yeniden tasarlamak ya da kuralı kodda denetlemek gerekir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="pee12-title pee12-desc">
      <title id="pee12-title">Gevşek şemadan katı şemaya</title>
      <desc id="pee12-desc">Solda gevşek şema, sağda katı şema vardır, aralarında bir ok bulunur. Gevşek şemada yalnızca ekip zorunludur, ton isteğe bağlı bir metindir, additionalProperties tanımlı değildir ve bir allOf kuralı vardır. Katı şemada bütün alanlar zorunludur, ton metin ya da null olabilir, additionalProperties false olmuştur. allOf kuralı tehlike rengiyle elle çözülmeli olarak işaretlenmiştir.</desc>
      <defs>
        <marker id="pee12-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b" x="170" y="20">Gevşek şema</text>
      <text class="t-b" x="550" y="20">Katı şema</text>

      <rect class="n" x="20" y="36" width="300" height="44" rx="6" />
      <text class="t-xs t-mono t-start" x="34" y="58">"required": ["ekip"]</text>
      <rect class="n" x="20" y="88" width="300" height="44" rx="6" />
      <text class="t-xs t-mono t-start" x="34" y="110">"ton": {"type": "string", ...}</text>
      <rect class="n" x="20" y="140" width="300" height="44" rx="6" />
      <text class="t-xs t-start t-muted" x="34" y="162">additionalProperties tanımlı değil</text>
      <rect class="n-warn" x="20" y="192" width="300" height="44" rx="6" />
      <text class="t-xs t-mono t-start t-on-warn" x="34" y="214">"allOf": [...]</text>

      <path class="l-accent" d="M330 136 H388" marker-end="url(#pee12-ah)" />
      <text class="t-xs t-accent" x="360" y="124">katiya_cevir</text>

      <rect class="n-tip" x="400" y="36" width="300" height="44" rx="6" />
      <text class="t-xs t-mono t-start t-on-tip" x="414" y="58">"required": ["ekip", "ton", "urunler"]</text>
      <rect class="n-tip" x="400" y="88" width="300" height="44" rx="6" />
      <text class="t-xs t-mono t-start t-on-tip" x="414" y="110">"ton": {"type": ["string", "null"]}</text>
      <rect class="n-tip" x="400" y="140" width="300" height="44" rx="6" />
      <text class="t-xs t-mono t-start t-on-tip" x="414" y="162">"additionalProperties": false</text>
      <rect class="n-danger" x="400" y="192" width="300" height="44" rx="6" />
      <text class="t-xs t-start t-on-danger" x="414" y="214">allOf: otomatik çevrilemez, elle çözülmeli</text>

      <text class="t-xs t-muted" x="360" y="266">Değişiklikler ve engeller ayrı listelerde raporlanır; engel varsa şema API'ye gönderilmez.</text>
    </svg>
  </DiagramFrame>
</template>
