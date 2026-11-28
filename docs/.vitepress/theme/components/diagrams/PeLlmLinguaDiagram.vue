<template>
  <DiagramFrame caption="LLMLingua'nın (Jiang ve arkadaşları, 2023) kabadan inceye sıkıştırma düzeni. Bütçe denetleyicisi talimata, örneklere ve soruya farklı sıkıştırma oranları verir ve gereksiz örnekleri bütünüyle atar. Ardından küçük bir dil modeli kalan metni parça parça okur ve kolay tahmin edilen token'ları çıkarır. Sıkıştırılmış prompt asıl modele gönderilir.">
    <svg viewBox="0 0 720 240" role="img" aria-labelledby="peg15-title peg15-desc">
      <title id="peg15-title">LLMLingua ile prompt sıkıştırma</title>
      <desc id="peg15-desc">Dört kutu soldan sağa: uzun prompt (talimat, örnekler, soru), bütçe denetleyicisi (bölümlere oran dağıtır, gereksiz örnekleri atar), token düzeyinde yinelemeli sıkıştırma (küçük model kolay tahmin edilen token'ları atar) ve hedef model. Altta makalenin GSM8K sonucu: yaklaşık 20 kat sıkıştırmada yaklaşık 1,5 puan kayıp.</desc>
      <defs>
        <marker id="peg15-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="30" width="155" height="100" rx="6" />
      <text class="t-sm t-b" x="97" y="52">Uzun prompt</text>
      <text class="t-xs t-muted" x="97" y="76">talimat</text>
      <text class="t-xs t-muted" x="97" y="94">+ çok sayıda örnek</text>
      <text class="t-xs t-muted" x="97" y="112">+ soru</text>

      <rect class="n-info" x="195" y="30" width="155" height="100" rx="6" />
      <text class="t-sm t-b t-on-info" x="272" y="52">Bütçe denetleyicisi</text>
      <text class="t-xs t-on-info" x="272" y="76">bölümlere ayrı oran</text>
      <text class="t-xs t-on-info" x="272" y="94">verir, gereksiz</text>
      <text class="t-xs t-on-info" x="272" y="112">örnekleri atar</text>

      <rect class="n-info" x="370" y="30" width="155" height="100" rx="6" />
      <text class="t-sm t-b t-on-info" x="447" y="52">Token düzeyinde</text>
      <text class="t-xs t-on-info" x="447" y="76">küçük model parça parça</text>
      <text class="t-xs t-on-info" x="447" y="94">okur, kolay tahmin</text>
      <text class="t-xs t-on-info" x="447" y="112">edilen token'ları atar</text>

      <rect class="n-accent" x="545" y="30" width="155" height="100" rx="6" />
      <text class="t-sm t-b t-on-accent" x="622" y="52">Hedef model</text>
      <text class="t-xs t-on-accent" x="622" y="76">kısa prompt'u okur</text>
      <text class="t-xs t-on-accent" x="622" y="94">ve cevaplar</text>

      <path class="l" d="M175 80 H191" marker-end="url(#peg15-ah)" />
      <path class="l" d="M350 80 H366" marker-end="url(#peg15-ah)" />
      <path class="l" d="M525 80 H541" marker-end="url(#peg15-ah)" />

      <rect class="n-ghost" x="20" y="160" width="680" height="56" rx="6" />
      <text class="t-sm t-b" x="360" y="180">Makaledeki GSM8K sonucu (GPT-3.5-Turbo, 2023)</text>
      <text class="t-xs t-muted" x="360" y="200">kesin eşleşme puanı sıkıştırmasız 78,85; yaklaşık 20 kat sıkıştırmada 77,33 (~1,5 puan kayıp)</text>
    </svg>
  </DiagramFrame>
</template>
