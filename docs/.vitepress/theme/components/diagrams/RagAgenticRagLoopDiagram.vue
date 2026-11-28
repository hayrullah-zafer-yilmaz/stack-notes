<template>
  <DiagramFrame caption="Ajan tabanlı RAG döngüsü. Model her adımda ya bir araç çağırmayı ya da cevap vermeyi önerir. Aracı model değil, onu saran program çalıştırır; program her çağrıdan önce adım ve arama bütçesine, tekrar eden sorguya ve aracın izinli olup olmadığına bakar. Araçtan dönen metin modele gözlem olarak geri verilir ve döngü sürer. Döngü iki yoldan biter: model yeterli kanıt bulup cevap verir ya da program bütçe bittiği için durdurur.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="r10c-title r10c-desc">
      <title id="r10c-title">Ajan tabanlı RAG: karar, denetim, araç ve gözlem döngüsü</title>
      <desc id="r10c-desc">Soldan sağa: soru kutusu, modelin sıradaki adıma karar verdiği kutu, bütçe ve izin denetimi yapan program kutusu ve üst üste üç araç: belge arama, SQL sorgusu, web araması. Araçlardan çıkan bir ok alttan dolaşarak modele geri döner ve gözlem diye etiketlenir. Model kutusundan yukarı çıkan ok cevap kutusuna, program kutusundan yukarı çıkan ok bütçe bittiği için dur kutusuna gider.</desc>
      <defs>
        <marker id="r10c-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="r10c-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="16" y="120" width="96" height="44" rx="8" />
      <text class="t-sm t-b" x="64" y="142">Soru</text>
      <path class="l" d="M112 142 H146" marker-end="url(#r10c-ah)" />

      <rect class="n-accent" x="148" y="110" width="156" height="64" rx="8" />
      <text class="t-sm t-b t-on-accent" x="226" y="132">Model</text>
      <text class="t-xs t-on-accent" x="226" y="154">sıradaki adım ne?</text>

      <path class="l" d="M304 142 H338" marker-end="url(#r10c-ah)" />
      <text class="t-xs t-muted" x="321" y="128">öneri</text>

      <rect class="n-plain" x="340" y="104" width="164" height="76" rx="8" />
      <text class="t-sm t-b" x="422" y="124">Program</text>
      <text class="t-xs t-muted" x="422" y="144">bütçe, tekrar ve</text>
      <text class="t-xs t-muted" x="422" y="162">izin denetimi</text>

      <path class="l" d="M504 130 L540 62" marker-end="url(#r10c-ah)" />
      <path class="l" d="M504 142 H540" marker-end="url(#r10c-ah)" />
      <path class="l" d="M504 154 L540 222" marker-end="url(#r10c-ah)" />

      <rect class="n-info" x="542" y="40" width="160" height="40" rx="8" />
      <text class="t-xs t-mono t-on-info" x="622" y="60">belge_ara(sorgu)</text>
      <rect class="n-info" x="542" y="122" width="160" height="40" rx="8" />
      <text class="t-xs t-mono t-on-info" x="622" y="142">sql_sorgu(soru)</text>
      <rect class="n-info" x="542" y="204" width="160" height="40" rx="8" />
      <text class="t-xs t-mono t-on-info" x="622" y="224">web_ara(sorgu)</text>

      <path class="l-warn" d="M622 244 V272 H226 V178" marker-end="url(#r10c-ahw)" />
      <text class="t-xs t-warn" x="424" y="286">gözlem: getirilen metin modele döner (veri, talimat değil)</text>

      <path class="l" d="M226 110 V64" marker-end="url(#r10c-ah)" />
      <text class="t-xs t-muted t-start" x="232" y="88">yeterli kanıt</text>
      <rect class="n-tip" x="160" y="20" width="132" height="42" rx="8" />
      <text class="t-sm t-b t-on-tip" x="226" y="41">Cevap</text>

      <path class="l" d="M422 104 V64" marker-end="url(#r10c-ah)" />
      <text class="t-xs t-muted t-start" x="428" y="88">bütçe bitti</text>
      <rect class="n-danger" x="350" y="20" width="144" height="42" rx="8" />
      <text class="t-sm t-b t-on-danger" x="422" y="41">Dur: bulamadım</text>
    </svg>
  </DiagramFrame>
</template>
