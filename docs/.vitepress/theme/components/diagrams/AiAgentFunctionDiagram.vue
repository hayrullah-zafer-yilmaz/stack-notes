<template>
  <DiagramFrame caption="Ajan fonksiyonu, olası her algı dizisini bir eyleme eşleyen soyut bir tablodur ve algı dizileri uzadıkça sonsuza kadar büyür. Ajan programı ise bu eşlemeyi birkaç satırla gerçekleştiren somut koddur. Program, bir mimari (donanım ve algılayıcılar) üzerinde çalışır.">
    <svg viewBox="0 0 720 350" role="img" aria-labelledby="yzg2-title yzg2-desc">
      <title id="yzg2-title">Ajan fonksiyonu ve ajan programı</title>
      <desc id="yzg2-desc">Solda algı dizilerini eylemlere eşleyen bir tablo, sağda aynı davranışı üreten altı satırlık bir Python fonksiyonu vardır. Sağdan sola giden ok, programın fonksiyonu gerçekleştirdiğini gösterir. Altta ajan eşittir mimari artı program yazan bir kutu bulunur.</desc>
      <defs>
        <marker id="yzg2-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="20" width="330" height="230" rx="8" />
      <text class="t-b" x="185" y="40">Ajan fonksiyonu</text>
      <text class="t-xs t-muted" x="185" y="58">soyut: her algı dizisine bir eylem</text>

      <text class="t-sm t-b" x="115" y="82">Algı dizisi</text>
      <text class="t-sm t-b" x="275" y="82">Eylem</text>
      <path class="l l-thin" d="M35 94 H335" />
      <path class="l l-thin" d="M205 72 V200" />

      <text class="t-sm t-mono" x="115" y="112">[soguk]</text>
      <text class="t-sm t-mono" x="275" y="112">isiticiyi_ac</text>
      <text class="t-sm t-mono" x="115" y="135">[normal]</text>
      <text class="t-sm t-mono" x="275" y="135">bekle</text>
      <text class="t-sm t-mono" x="115" y="158">[soguk, soguk]</text>
      <text class="t-sm t-mono" x="275" y="158">isiticiyi_ac</text>
      <text class="t-sm t-mono" x="115" y="181">[soguk, normal]</text>
      <text class="t-sm t-mono" x="275" y="181">bekle</text>
      <text class="t-xs t-muted" x="185" y="222">… algı dizisi uzadıkça satırlar sonsuza kadar artar</text>

      <rect class="n-accent" x="370" y="20" width="330" height="230" rx="8" />
      <text class="t-b t-on-accent" x="535" y="40">Ajan programı</text>
      <text class="t-xs t-on-accent" x="535" y="58">somut: o anki algıdan eylem üretir</text>

      <text class="t-sm t-mono t-on-accent t-start" x="392" y="88">def ajan(algi):</text>
      <text class="t-sm t-mono t-on-accent t-start" x="412" y="110">if algi == "soguk":</text>
      <text class="t-sm t-mono t-on-accent t-start" x="432" y="132">return "isiticiyi_ac"</text>
      <text class="t-sm t-mono t-on-accent t-start" x="412" y="154">if algi == "sicak":</text>
      <text class="t-sm t-mono t-on-accent t-start" x="432" y="176">return "isiticiyi_kapat"</text>
      <text class="t-sm t-mono t-on-accent t-start" x="412" y="198">return "bekle"</text>
      <text class="t-xs t-on-accent" x="535" y="228">birkaç satır, sonsuz tablonun yerini tutar</text>

      <path class="l" d="M535 250 V272 H185 V254" marker-end="url(#yzg2-ah)" />
      <text class="t-xs t-muted" x="360" y="262">program, fonksiyonu gerçekleştirir</text>

      <rect class="n-strong" x="20" y="290" width="680" height="44" rx="6" />
      <text class="t-sm" x="360" y="312">Ajan = mimari (donanım, algılayıcılar, eyleyiciler) + ajan programı</text>
    </svg>
  </DiagramFrame>
</template>
