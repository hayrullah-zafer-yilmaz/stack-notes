<template>
  <DiagramFrame caption="Son harf birleştirme görevinde doğruluk, listedeki sözcük sayısına göre (Zhou ve arkadaşları, 2022; code-davinci-002). Prompt'taki örnekler kısa listelerden oluşuyordu. Liste uzadıkça düşünce zincirinin başarısı hızla düşüyor; en kolaydan en zora prompt'ta her adım aynı kısa kalıpta kaldığı için düşüş çok daha yavaş.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="ped11-title ped11-desc">
      <title id="ped11-title">Son harf birleştirme: düşünce zinciri ile en kolaydan en zora</title>
      <desc id="ped11-desc">Gruplanmış çubuk grafik. Liste uzunluğu 4, 6, 8, 10 ve 12 için düşünce zinciri doğruluğu yüzde 84,2, 69,2, 50,2, 39,8 ve 31,8; en kolaydan en zora doğruluğu yüzde 94,0, 88,4, 83,0, 76,4 ve 74,0.</desc>

      <rect class="n-warn" x="420" y="12" width="14" height="14" rx="2" />
      <text class="t-xs t-start" x="440" y="19">Düşünce zinciri</text>
      <rect class="n-accent" x="550" y="12" width="14" height="14" rx="2" />
      <text class="t-xs t-start" x="570" y="19">En kolaydan en zora</text>

      <path class="l-axis" d="M80 40 V240 H700" />
      <text class="t-xs t-muted t-end" x="72" y="240">%0</text>
      <text class="t-xs t-muted t-end" x="72" y="140">%50</text>
      <text class="t-xs t-muted t-end" x="72" y="40">%100</text>
      <path class="l l-thin l-dash" d="M80 140 H700" />

      <rect class="n-warn" x="106" y="71.6" width="40" height="168.4" rx="3" />
      <text class="t-xs" x="126" y="62">%84,2</text>
      <rect class="n-accent" x="154" y="52" width="40" height="188" rx="3" />
      <text class="t-xs" x="174" y="44">%94,0</text>

      <rect class="n-warn" x="226" y="101.6" width="40" height="138.4" rx="3" />
      <text class="t-xs" x="246" y="92">%69,2</text>
      <rect class="n-accent" x="274" y="63.2" width="40" height="176.8" rx="3" />
      <text class="t-xs" x="294" y="55">%88,4</text>

      <rect class="n-warn" x="346" y="139.6" width="40" height="100.4" rx="3" />
      <text class="t-xs" x="366" y="130">%50,2</text>
      <rect class="n-accent" x="394" y="74" width="40" height="166" rx="3" />
      <text class="t-xs" x="414" y="65">%83,0</text>

      <rect class="n-warn" x="466" y="160.4" width="40" height="79.6" rx="3" />
      <text class="t-xs" x="486" y="151">%39,8</text>
      <rect class="n-accent" x="514" y="87.2" width="40" height="152.8" rx="3" />
      <text class="t-xs" x="534" y="78">%76,4</text>

      <rect class="n-warn" x="586" y="176.4" width="40" height="63.6" rx="3" />
      <text class="t-xs" x="606" y="167">%31,8</text>
      <rect class="n-accent" x="634" y="92" width="40" height="148" rx="3" />
      <text class="t-xs" x="654" y="83">%74,0</text>

      <text class="t-sm t-b" x="150" y="258">L = 4</text>
      <text class="t-sm t-b" x="270" y="258">L = 6</text>
      <text class="t-sm t-b" x="390" y="258">L = 8</text>
      <text class="t-sm t-b" x="510" y="258">L = 10</text>
      <text class="t-sm t-b" x="630" y="258">L = 12</text>
      <text class="t-xs t-muted" x="390" y="284">listedeki sözcük sayısı</text>
    </svg>
  </DiagramFrame>
</template>
