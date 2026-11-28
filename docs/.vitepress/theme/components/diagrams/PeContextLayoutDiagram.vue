<template>
  <DiagramFrame caption="Uzun belgeli bir prompt için yaygın bir yerleşim. Değişmeyen kurallar en başta durur; bu hem okunurluğu hem de önbelleğe almayı kolaylaştırır. Etiketli belgeler ortada, görev ve soru en sondadır. Anthropic belgeleri (2026) uzun belgeleri yukarıya, soruyu sona koymayı önerir. OpenAI'nin GPT-4.1 rehberi (2025) ise talimatları bağlamın hem başına hem sonuna yazmayı önerir. İkisi de bu yerleşimle uyumludur; kendi verinizle ölçerek karar verin.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="peb7-title peb7-desc">
      <title id="peb7-title">Uzun belgeli bir prompt'un yerleşimi</title>
      <desc id="peb7-desc">Solda yukarıdan aşağı dört katman: sistem prompt'u, etiketli belgeler, örnekler ve en altta görev ile soru. Belgeler katmanı en büyüğüdür ve içinde kaynak ve tarih etiketli üç belge vardır. Sağda üç not: değişmeyen kısım başta, uzun belgeler ortada, soru ve önemli talimatlar sonda.</desc>
      <defs>
        <marker id="peb7-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="20" y="16" width="400" height="50" rx="6" />
      <text class="t-sm t-b t-on-accent" x="220" y="33">1. Sistem prompt'u</text>
      <text class="t-xs t-on-accent" x="220" y="52">rol, kalıcı kurallar, çıktı biçimi</text>

      <rect class="n" x="20" y="76" width="400" height="140" rx="6" />
      <text class="t-sm t-b" x="220" y="94">2. Belgeler (uzun bağlam)</text>
      <rect class="n-plain" x="40" y="110" width="360" height="28" rx="4" />
      <text class="t-xs t-mono" x="220" y="124">&lt;belge id="1" kaynak="iade.md" tarih="2026-09"&gt;</text>
      <rect class="n-plain" x="40" y="144" width="360" height="28" rx="4" />
      <text class="t-xs t-mono" x="220" y="158">&lt;belge id="2" kaynak="kargo.md" tarih="2026-05"&gt;</text>
      <rect class="n-plain" x="40" y="178" width="360" height="28" rx="4" />
      <text class="t-xs t-mono" x="220" y="192">&lt;belge id="3" kaynak="sss.md" tarih="2026-10"&gt;</text>

      <rect class="n" x="20" y="226" width="400" height="36" rx="6" />
      <text class="t-sm t-b" x="220" y="244">3. Örnekler (gerekiyorsa)</text>

      <rect class="n-tip" x="20" y="272" width="400" height="46" rx="6" />
      <text class="t-sm t-b t-on-tip" x="220" y="287">4. Görev ve soru</text>
      <text class="t-xs t-on-tip" x="220" y="305">önemli talimatı burada bir kez daha yazın</text>

      <path class="l l-thin" d="M424 41 H470" marker-end="url(#peb7-ah)" />
      <path class="l l-thin" d="M424 146 H470" marker-end="url(#peb7-ah)" />
      <path class="l l-thin" d="M424 295 H470" marker-end="url(#peb7-ah)" />

      <text class="t-xs t-b t-start" x="476" y="34">Değişmeyen kısım başta</text>
      <text class="t-xs t-muted t-start" x="476" y="50">her istekte aynı; önbelleğe alınabilir</text>

      <text class="t-xs t-b t-start" x="476" y="130">Uzun belgeler ortada</text>
      <text class="t-xs t-muted t-start" x="476" y="146">her biri etiketli, kaynaklı, tarihli</text>
      <text class="t-xs t-muted t-start" x="476" y="162">yalnızca soruyla ilgili olanlar</text>

      <text class="t-xs t-b t-start" x="476" y="288">Soru sonda</text>
      <text class="t-xs t-muted t-start" x="476" y="304">model okumayı soruyla bitirir</text>
    </svg>
  </DiagramFrame>
</template>
