<template>
  <DiagramFrame caption="Uzman karışımı fikri 1991'de küçük sinir ağlarıyla ortaya çıktı. 2017'de seyrek kapılı katmanla dev ölçeğe taşındı, 2020'den sonra Transformer modellerinin içine yerleşti. Bugün hem açık ağırlıklı hem kapalı öncü modellerin bir kısmı MoE kullanıyor.">
    <svg viewBox="0 0 720 180" role="img" aria-labelledby="lml2-title lml2-desc">
      <title id="lml2-title">Uzman karışımının kısa tarihi</title>
      <desc id="lml2-desc">Soldan sağa bir zaman çizgisi: 1991 Jacobs ve arkadaşlarının uyarlanır yerel uzmanları, 2017 Shazeer ve arkadaşlarının seyrek kapılı MoE katmanı, 2020 GShard ile Transformer içinde top-2 yönlendirme, 2021 Switch Transformer ile top-1 ve 1,6 trilyon parametre, 2023 açık ağırlıklı Mixtral 8x7B, 2024 DeepSeek-V2 ve V3 ile ince taneli ve ortak uzmanlar, 2026'da Gemini 4 ve DeepSeek-V4 gibi öncü modeller.</desc>

      <path class="l-axis" d="M20 94 H700" />

      <circle class="dot" cx="50" cy="94" r="5" />
      <text class="t-sm t-b t-start" x="20" y="30">Jacobs ve ark.</text>
      <text class="t-xs t-muted t-start" x="20" y="48">uyarlanır yerel uzmanlar</text>
      <text class="t-sm t-b" x="50" y="76">1991</text>

      <circle class="dot-accent" cx="153" cy="94" r="5" />
      <text class="t-sm t-b" x="153" y="114">2017</text>
      <text class="t-sm t-b" x="153" y="142">Shazeer ve ark.</text>
      <text class="t-xs t-muted" x="153" y="160">seyrek kapılı MoE katmanı</text>

      <circle class="dot" cx="256" cy="94" r="5" />
      <text class="t-sm t-b" x="256" y="30">GShard</text>
      <text class="t-xs t-muted" x="256" y="48">Transformer'da top-2</text>
      <text class="t-sm t-b" x="256" y="76">2020</text>

      <circle class="dot-accent" cx="359" cy="94" r="5" />
      <text class="t-sm t-b" x="359" y="114">2021</text>
      <text class="t-sm t-b" x="359" y="142">Switch Transformer</text>
      <text class="t-xs t-muted" x="359" y="160">top-1, 1,6T parametre</text>

      <circle class="dot" cx="462" cy="94" r="5" />
      <text class="t-sm t-b" x="462" y="30">Mixtral 8x7B</text>
      <text class="t-xs t-muted" x="462" y="48">açık ağırlıklı MoE</text>
      <text class="t-sm t-b" x="462" y="76">2023</text>

      <circle class="dot" cx="565" cy="94" r="5" />
      <text class="t-sm t-b" x="565" y="114">2024</text>
      <text class="t-sm t-b" x="565" y="142">DeepSeek-V2 ve V3</text>
      <text class="t-xs t-muted" x="565" y="160">ince taneli + ortak uzman</text>

      <circle class="dot-accent" cx="668" cy="94" r="5" />
      <text class="t-sm t-b t-end" x="700" y="30">Öncü modellerde MoE</text>
      <text class="t-xs t-muted t-end" x="700" y="48">Gemini 4, DeepSeek-V4</text>
      <text class="t-sm t-b" x="668" y="76">2026</text>
    </svg>
  </DiagramFrame>
</template>
