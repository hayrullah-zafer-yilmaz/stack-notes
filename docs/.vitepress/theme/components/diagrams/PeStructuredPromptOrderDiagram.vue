<template>
  <DiagramFrame caption="Uzun belgelerle çalışırken iki sağlayıcının önerdiği iki farklı sıralama. Anthropic belgeleri (2026) uzun veriyi başa, soruyu sona koymayı önerir. OpenAI'nin GPT-4.1 prompt rehberi (2025) talimatları hem başa hem sona yazmayı, tek kez yazılacaksa başa koymayı önerir. İkisi de kendi testlerine dayanır; kendi verinizde ikisini de deneyin.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="pee2-title pee2-desc">
      <title id="pee2-title">Uzun bağlamda bölümlerin sırası</title>
      <desc id="pee2-desc">İki sütun vardır. Soldaki sütunun başlığı Anthropic belgeleri, 2026. Yukarıdan aşağı büyük bir belgeler kutusu, ardından talimatlar ve örnekler, en altta soru yer alır. Sağdaki sütunun başlığı OpenAI GPT-4.1 rehberi, 2025. Yukarıdan aşağı talimatlar, büyük bir belgeler kutusu ve yeniden talimatlar yer alır.</desc>

      <text class="t-b" x="185" y="24">Anthropic belgeleri (2026)</text>
      <text class="t-xs t-muted" x="185" y="42">uzun veri başta, soru sonda</text>
      <text class="t-b" x="535" y="24">OpenAI GPT-4.1 rehberi (2025)</text>
      <text class="t-xs t-muted" x="535" y="42">talimat hem başta hem sonda</text>

      <rect class="n-warn" x="40" y="58" width="290" height="120" rx="6" />
      <text class="t-b t-on-warn" x="185" y="108">Belgeler</text>
      <text class="t-xs t-on-warn" x="185" y="128">20 bin token ve üstü</text>
      <rect class="n" x="40" y="186" width="290" height="40" rx="6" />
      <text class="t-sm" x="185" y="206">Talimatlar ve örnekler</text>
      <rect class="n-accent" x="40" y="234" width="290" height="40" rx="6" />
      <text class="t-sm t-b t-on-accent" x="185" y="254">Soru</text>

      <rect class="n-accent" x="390" y="58" width="290" height="40" rx="6" />
      <text class="t-sm t-b t-on-accent" x="535" y="78">Talimatlar</text>
      <rect class="n-warn" x="390" y="106" width="290" height="120" rx="6" />
      <text class="t-b t-on-warn" x="535" y="156">Belgeler</text>
      <text class="t-xs t-on-warn" x="535" y="176">uzun bağlam</text>
      <rect class="n-accent" x="390" y="234" width="290" height="40" rx="6" />
      <text class="t-sm t-b t-on-accent" x="535" y="254">Talimatlar (yeniden)</text>

      <path class="l l-thin l-dash" d="M360 58 V274" />
    </svg>
  </DiagramFrame>
</template>
