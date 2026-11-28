<template>
  <DiagramFrame caption="Üç paralelliğin birlikte kullanıldığı (3D) küçük bir düzen. Her aşama içindeki iki GPU bir katmanı ikiye böler (TP), iki aşama katmanları paylaşır ve aktivasyonu sağa iletir (PP), iki kopya verinin farklı yarılarını işler ve gradyanlarını eşler (DP). Gerçek sistemlerde aynı düzen binlerce GPU'ya yayılır.">
    <svg viewBox="0 0 720 400" role="img" aria-labelledby="lmo4-title lmo4-desc">
      <title id="lmo4-title">Tensör, ardışık düzen ve veri paralelliğinin birleşimi: 8 GPU</title>
      <desc id="lmo4-desc">İki satır halinde sekiz GPU. Her satır bir model kopyasıdır ve verinin farklı yarısını işler. Her satırda solda aşama 1 (K1 ve K2 katmanları), sağda aşama 2 (K3 ve K4) vardır; her aşamadaki iki GPU katmanların sol ve sağ yarısını tutar. Satırlar arasında kesikli oklar gradyan all-reduce iletişimini gösterir.</desc>
      <defs>
        <marker id="lmo4-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lmo4-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="64" width="92" height="112" rx="6" />
      <text class="t-b" x="66" y="108">Kopya 1</text>
      <text class="t-xs t-muted" x="66" y="130">tam model</text>
      <rect class="n-ghost" x="119" y="58" width="282" height="124" rx="10" />
      <rect class="n-ghost" x="424" y="58" width="282" height="124" rx="10" />
      <rect class="n-plain" x="125" y="64" width="130" height="112" rx="8" />
      <text class="t-xs t-b t-muted" x="190" y="76">GPU 0</text>
      <rect class="n-ghost" x="135" y="88" width="110" height="12" rx="3" />
      <rect class="n-accent" x="135" y="88" width="55" height="12" rx="3" />
      <rect class="n-ghost" x="135" y="104" width="110" height="12" rx="3" />
      <rect class="n-info" x="135" y="104" width="55" height="12" rx="3" />
      <rect class="n-ghost" x="135" y="120" width="110" height="12" rx="3" />
      <rect class="n-ghost" x="135" y="136" width="110" height="12" rx="3" />
      <rect class="n-strong" x="135" y="154" width="110" height="16" rx="3" />
      <text class="t-xs" x="190" y="162">veri yarısı 1</text>
      <rect class="n-plain" x="265" y="64" width="130" height="112" rx="8" />
      <text class="t-xs t-b t-muted" x="330" y="76">GPU 1</text>
      <rect class="n-ghost" x="275" y="88" width="110" height="12" rx="3" />
      <rect class="n-accent" x="330" y="88" width="55" height="12" rx="3" />
      <rect class="n-ghost" x="275" y="104" width="110" height="12" rx="3" />
      <rect class="n-info" x="330" y="104" width="55" height="12" rx="3" />
      <rect class="n-ghost" x="275" y="120" width="110" height="12" rx="3" />
      <rect class="n-ghost" x="275" y="136" width="110" height="12" rx="3" />
      <rect class="n-strong" x="275" y="154" width="110" height="16" rx="3" />
      <text class="t-xs" x="330" y="162">veri yarısı 1</text>
      <rect class="n-plain" x="430" y="64" width="130" height="112" rx="8" />
      <text class="t-xs t-b t-muted" x="495" y="76">GPU 2</text>
      <rect class="n-ghost" x="440" y="88" width="110" height="12" rx="3" />
      <rect class="n-ghost" x="440" y="104" width="110" height="12" rx="3" />
      <rect class="n-ghost" x="440" y="120" width="110" height="12" rx="3" />
      <rect class="n-tip" x="440" y="120" width="55" height="12" rx="3" />
      <rect class="n-ghost" x="440" y="136" width="110" height="12" rx="3" />
      <rect class="n-warn" x="440" y="136" width="55" height="12" rx="3" />
      <rect class="n-strong" x="440" y="154" width="110" height="16" rx="3" />
      <text class="t-xs" x="495" y="162">veri yarısı 1</text>
      <rect class="n-plain" x="570" y="64" width="130" height="112" rx="8" />
      <text class="t-xs t-b t-muted" x="635" y="76">GPU 3</text>
      <rect class="n-ghost" x="580" y="88" width="110" height="12" rx="3" />
      <rect class="n-ghost" x="580" y="104" width="110" height="12" rx="3" />
      <rect class="n-ghost" x="580" y="120" width="110" height="12" rx="3" />
      <rect class="n-tip" x="635" y="120" width="55" height="12" rx="3" />
      <rect class="n-ghost" x="580" y="136" width="110" height="12" rx="3" />
      <rect class="n-warn" x="635" y="136" width="55" height="12" rx="3" />
      <rect class="n-strong" x="580" y="154" width="110" height="16" rx="3" />
      <text class="t-xs" x="635" y="162">veri yarısı 1</text>
      <path class="l" d="M401 120 H420" marker-end="url(#lmo4-ah)" />
      <text class="t-xs t-muted" x="412" y="106">PP</text>

      <rect class="n" x="20" y="234" width="92" height="112" rx="6" />
      <text class="t-b" x="66" y="278">Kopya 2</text>
      <text class="t-xs t-muted" x="66" y="300">tam model</text>
      <rect class="n-ghost" x="119" y="228" width="282" height="124" rx="10" />
      <rect class="n-ghost" x="424" y="228" width="282" height="124" rx="10" />
      <rect class="n-plain" x="125" y="234" width="130" height="112" rx="8" />
      <text class="t-xs t-b t-muted" x="190" y="246">GPU 4</text>
      <rect class="n-ghost" x="135" y="258" width="110" height="12" rx="3" />
      <rect class="n-accent" x="135" y="258" width="55" height="12" rx="3" />
      <rect class="n-ghost" x="135" y="274" width="110" height="12" rx="3" />
      <rect class="n-info" x="135" y="274" width="55" height="12" rx="3" />
      <rect class="n-ghost" x="135" y="290" width="110" height="12" rx="3" />
      <rect class="n-ghost" x="135" y="306" width="110" height="12" rx="3" />
      <rect class="n-strong" x="135" y="324" width="110" height="16" rx="3" />
      <text class="t-xs" x="190" y="332">veri yarısı 2</text>
      <rect class="n-plain" x="265" y="234" width="130" height="112" rx="8" />
      <text class="t-xs t-b t-muted" x="330" y="246">GPU 5</text>
      <rect class="n-ghost" x="275" y="258" width="110" height="12" rx="3" />
      <rect class="n-accent" x="330" y="258" width="55" height="12" rx="3" />
      <rect class="n-ghost" x="275" y="274" width="110" height="12" rx="3" />
      <rect class="n-info" x="330" y="274" width="55" height="12" rx="3" />
      <rect class="n-ghost" x="275" y="290" width="110" height="12" rx="3" />
      <rect class="n-ghost" x="275" y="306" width="110" height="12" rx="3" />
      <rect class="n-strong" x="275" y="324" width="110" height="16" rx="3" />
      <text class="t-xs" x="330" y="332">veri yarısı 2</text>
      <rect class="n-plain" x="430" y="234" width="130" height="112" rx="8" />
      <text class="t-xs t-b t-muted" x="495" y="246">GPU 6</text>
      <rect class="n-ghost" x="440" y="258" width="110" height="12" rx="3" />
      <rect class="n-ghost" x="440" y="274" width="110" height="12" rx="3" />
      <rect class="n-ghost" x="440" y="290" width="110" height="12" rx="3" />
      <rect class="n-tip" x="440" y="290" width="55" height="12" rx="3" />
      <rect class="n-ghost" x="440" y="306" width="110" height="12" rx="3" />
      <rect class="n-warn" x="440" y="306" width="55" height="12" rx="3" />
      <rect class="n-strong" x="440" y="324" width="110" height="16" rx="3" />
      <text class="t-xs" x="495" y="332">veri yarısı 2</text>
      <rect class="n-plain" x="570" y="234" width="130" height="112" rx="8" />
      <text class="t-xs t-b t-muted" x="635" y="246">GPU 7</text>
      <rect class="n-ghost" x="580" y="258" width="110" height="12" rx="3" />
      <rect class="n-ghost" x="580" y="274" width="110" height="12" rx="3" />
      <rect class="n-ghost" x="580" y="290" width="110" height="12" rx="3" />
      <rect class="n-tip" x="635" y="290" width="55" height="12" rx="3" />
      <rect class="n-ghost" x="580" y="306" width="110" height="12" rx="3" />
      <rect class="n-warn" x="635" y="306" width="55" height="12" rx="3" />
      <rect class="n-strong" x="580" y="324" width="110" height="16" rx="3" />
      <text class="t-xs" x="635" y="332">veri yarısı 2</text>
      <path class="l" d="M401 290 H420" marker-end="url(#lmo4-ah)" />
      <text class="t-xs t-muted" x="412" y="276">PP</text>

      <text class="t-sm t-b" x="266" y="22">Aşama 1: K1–K2</text>
      <text class="t-xs t-muted" x="266" y="40">TP=2: her katmanın yarısı</text>
      <text class="t-sm t-b" x="571" y="22">Aşama 2: K3–K4</text>
      <text class="t-xs t-muted" x="571" y="40">TP=2: her katmanın yarısı</text>
      <path class="l-accent l-dash" d="M190 190 V222" marker-end="url(#lmo4-ah-accent)" marker-start="url(#lmo4-ah-accent)" />
      <path class="l-accent l-dash" d="M330 190 V222" marker-end="url(#lmo4-ah-accent)" marker-start="url(#lmo4-ah-accent)" />
      <path class="l-accent l-dash" d="M495 190 V222" marker-end="url(#lmo4-ah-accent)" marker-start="url(#lmo4-ah-accent)" />
      <path class="l-accent l-dash" d="M635 190 V222" marker-end="url(#lmo4-ah-accent)" marker-start="url(#lmo4-ah-accent)" />
      <text class="t-xs t-accent t-start" x="20" y="206">gradyan all-reduce</text>
      <text class="t-b" x="360" y="384">Toplam GPU = TP × PP × DP = 2 × 2 × 2 = 8</text>
    </svg>
  </DiagramFrame>
</template>
