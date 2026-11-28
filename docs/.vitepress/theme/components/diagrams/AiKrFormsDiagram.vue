<template>
  <DiagramFrame caption="Aynı iki bilgi beş farklı temsil biçiminde yazılmıştır. Hepsi aynı şeyi söyler; ama her biri farklı bir soruyu kolaylaştırır. Mantık kesin çıkarım için, ağ ve çerçeve kalıtım için, kural tetiklenmek için, üçlü ise büyük ölçekte saklanıp sorgulanmak için uygundur.">
    <svg viewBox="0 0 720 430" role="img" aria-labelledby="yzc1-title yzc1-desc">
      <title id="yzc1-title">Aynı bilginin beş temsil biçimi</title>
      <desc id="yzc1-desc">Üstte "Tekir bir kedidir. Her kedi bir memelidir." bilgisi yazılıdır. Altında beş satır vardır: mantık, anlamsal ağ, çerçeve, üretim kuralı ve üçlü. Her satırın sağında aynı bilginin o biçimdeki yazılışı görünür; anlamsal ağ satırında Tekir, kedi ve memeli düğümleri oklarla bağlanmıştır.</desc>
      <defs>
        <marker id="yzc1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="160" y="14" width="400" height="56" rx="6" />
      <text class="t-b t-on-accent" x="360" y="32">Aynı bilgi</text>
      <text class="t-sm t-on-accent" x="360" y="54">Tekir bir kedidir. Her kedi bir memelidir.</text>

      <rect class="n-info" x="20" y="90" width="170" height="56" rx="6" />
      <text class="t-b t-on-info" x="105" y="108">Mantık</text>
      <text class="t-xs t-on-info" x="105" y="128">(logic)</text>
      <rect class="n" x="210" y="90" width="490" height="56" rx="6" />
      <text class="t-sm t-mono t-start" x="230" y="108">kedi(Tekir)</text>
      <text class="t-sm t-mono t-start" x="230" y="128">∀x (kedi(x) → memeli(x))</text>

      <rect class="n-info" x="20" y="156" width="170" height="56" rx="6" />
      <text class="t-b t-on-info" x="105" y="174">Anlamsal ağ</text>
      <text class="t-xs t-on-info" x="105" y="194">(semantic network)</text>
      <rect class="n" x="210" y="156" width="490" height="56" rx="6" />
      <rect class="n-plain" x="225" y="174" width="80" height="28" rx="14" />
      <text class="t-sm" x="265" y="188">Tekir</text>
      <rect class="n-plain" x="415" y="174" width="80" height="28" rx="14" />
      <text class="t-sm" x="455" y="188">kedi</text>
      <rect class="n-plain" x="605" y="174" width="80" height="28" rx="14" />
      <text class="t-sm" x="645" y="188">memeli</text>
      <path class="l" d="M305 188 H411" marker-end="url(#yzc1-ah)" />
      <path class="l" d="M495 188 H601" marker-end="url(#yzc1-ah)" />
      <text class="t-xs t-muted" x="358" y="168">bir örneğidir</text>
      <text class="t-xs t-muted" x="548" y="168">bir türüdür</text>

      <rect class="n-info" x="20" y="222" width="170" height="56" rx="6" />
      <text class="t-b t-on-info" x="105" y="240">Çerçeve</text>
      <text class="t-xs t-on-info" x="105" y="260">(frame)</text>
      <rect class="n" x="210" y="222" width="490" height="56" rx="6" />
      <text class="t-sm t-mono t-start" x="230" y="240">Tekir: { tür: kedi, renk: ? }</text>
      <text class="t-sm t-mono t-start" x="230" y="260">kedi:  { üst: memeli, bacak: 4 }</text>

      <rect class="n-info" x="20" y="288" width="170" height="56" rx="6" />
      <text class="t-b t-on-info" x="105" y="306">Üretim kuralı</text>
      <text class="t-xs t-on-info" x="105" y="326">(production rule)</text>
      <rect class="n" x="210" y="288" width="490" height="56" rx="6" />
      <text class="t-sm t-mono t-start" x="230" y="306">olgu: Tekir bir kedidir</text>
      <text class="t-sm t-mono t-start" x="230" y="326">EĞER ?x bir kedidir İSE ?x bir memelidir</text>

      <rect class="n-info" x="20" y="354" width="170" height="56" rx="6" />
      <text class="t-b t-on-info" x="105" y="372">Üçlü</text>
      <text class="t-xs t-on-info" x="105" y="392">(RDF triple)</text>
      <rect class="n" x="210" y="354" width="490" height="56" rx="6" />
      <text class="t-sm t-mono t-start" x="230" y="372">(Tekir, tür, kedi)</text>
      <text class="t-sm t-mono t-start" x="230" y="392">(kedi, alt sınıfı, memeli)</text>
    </svg>
  </DiagramFrame>
</template>
