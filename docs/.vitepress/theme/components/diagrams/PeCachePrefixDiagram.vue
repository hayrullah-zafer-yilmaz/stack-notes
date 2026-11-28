<template>
  <DiagramFrame caption="İstem önbelleği prompt'u kısaltmaz, aynı kalan başlangıç kısmının (önek) yeniden işlenmesini önler. İlk istekte önek işlenir ve önbelleğe yazılır; sonraki isteklerde önbellekten okunur, yalnızca değişen son kısım yeniden işlenir. Öneğin başına her istekte değişen bir şey (saat gibi) koyarsanız önek her seferinde farklı olur ve önbellek hiç kullanılamaz. Çarpanlar Anthropic'in 2026 belgelerindeki 5 dakikalık önbellek içindir; model ve sağlayıcıya göre değişir.">
    <svg viewBox="0 0 720 310" role="img" aria-labelledby="peg6-title peg6-desc">
      <title id="peg6-title">Sabit önek ve istem önbelleği</title>
      <desc id="peg6-desc">Üç istek aynı sabit önekle başlar: araçlar, sistem prompt'u ve uzun belge. İlk istekte önek önbelleğe yazılır, yaklaşık 1,25 kat ücretle. İkinci ve üçüncü istekte önek önbellekten okunur, yaklaşık 0,1 kat ücretle. Her isteğin sonundaki kullanıcı sorusu farklıdır ve her seferinde işlenir. Altta yanlış sıra: başta değişen bir saat bilgisi olduğu için önek her istekte farklıdır ve önbellek ıskalanır.</desc>

      <text class="t-sm t-b t-start" x="20" y="60">İstek 1</text>
      <rect class="n-warn" x="110" y="40" width="440" height="40" rx="4" />
      <text class="t-xs t-on-warn" x="330" y="60">sabit önek (araçlar, sistem, belge): önbelleğe yazılır (~1,25×)</text>
      <rect class="n-strong" x="560" y="40" width="140" height="40" rx="4" />
      <text class="t-xs" x="630" y="60">soru 1: işlenir</text>

      <text class="t-sm t-b t-start" x="20" y="110">İstek 2</text>
      <rect class="n-tip" x="110" y="90" width="440" height="40" rx="4" />
      <text class="t-xs t-on-tip" x="330" y="110">aynı önek: önbellekten okunur (~0,1×)</text>
      <rect class="n-strong" x="560" y="90" width="140" height="40" rx="4" />
      <text class="t-xs" x="630" y="110">soru 2: işlenir</text>

      <text class="t-sm t-b t-start" x="20" y="160">İstek 3</text>
      <rect class="n-tip" x="110" y="140" width="440" height="40" rx="4" />
      <text class="t-xs t-on-tip" x="330" y="160">aynı önek: önbellekten okunur (~0,1×)</text>
      <rect class="n-strong" x="560" y="140" width="140" height="40" rx="4" />
      <text class="t-xs" x="630" y="160">soru 3: işlenir</text>

      <path class="l l-thin l-dash" d="M20 205 H700" />
      <text class="t-sm t-b t-danger t-start" x="20" y="228">Yanlış sıra: değişen bilgi başta</text>

      <rect class="n-danger" x="110" y="244" width="120" height="40" rx="4" />
      <text class="t-xs t-on-danger" x="170" y="264">saat 14:03:27</text>
      <rect class="n" x="240" y="244" width="310" height="40" rx="4" />
      <text class="t-xs" x="395" y="264">sistem prompt'u + belge: her seferinde işlenir</text>
      <rect class="n-strong" x="560" y="244" width="140" height="40" rx="4" />
      <text class="t-xs" x="630" y="264">soru</text>
    </svg>
  </DiagramFrame>
</template>
