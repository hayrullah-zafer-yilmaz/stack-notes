<template>
  <DiagramFrame caption="Elle prompt iyileştirme döngüsü. Önce bir taban prompt ve bir değerlendirme kümesiyle ilk puan kaydedilir. Her turda yalnızca bir şey değiştirilir ve aynı küme üzerinde yeniden ölçülür. Puan iyileştiyse değişiklik kalır ve yeni taban olur, iyileşmediyse geri alınır. Döngü hedefe ulaşınca ya da denemeler fark yaratmayınca durur.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="peg1-title peg1-desc">
      <title id="peg1-title">Prompt iyileştirme döngüsü</title>
      <desc id="peg1-desc">Dört kutu yan yana: taban prompt ve eval kümesi, tek bir değişiklik, aynı kümeyle ölçüm ve karşılaştırma. Karşılaştırmadan iki yol çıkar: iyileştiyse değişikliği tut, iyileşmediyse geri al. İki yol da ikinci adıma, yani bir sonraki değişikliğe döner.</desc>
      <defs>
        <marker id="peg1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="40" width="150" height="74" rx="6" />
      <text class="t-sm t-b" x="95" y="60">1. Taban</text>
      <text class="t-xs" x="95" y="80">prompt + eval kümesi</text>
      <text class="t-xs t-muted" x="95" y="98">ilk puanı kaydet</text>

      <rect class="n" x="200" y="40" width="150" height="74" rx="6" />
      <text class="t-sm t-b" x="275" y="60">2. Tek değişiklik</text>
      <text class="t-xs" x="275" y="80">bir cümle, bir örnek</text>
      <text class="t-xs t-muted" x="275" y="98">ya da bir biçim kuralı</text>

      <rect class="n" x="380" y="40" width="150" height="74" rx="6" />
      <text class="t-sm t-b" x="455" y="60">3. Ölç</text>
      <text class="t-xs" x="455" y="80">aynı eval kümesiyle</text>
      <text class="t-xs t-muted" x="455" y="98">doğruluk, token, süre</text>

      <rect class="n-accent" x="560" y="40" width="140" height="74" rx="6" />
      <text class="t-sm t-b t-on-accent" x="630" y="60">4. Karşılaştır</text>
      <text class="t-xs t-on-accent" x="630" y="80">yeni puan eskisinden</text>
      <text class="t-xs t-on-accent" x="630" y="98">daha iyi mi?</text>

      <path class="l" d="M170 77 H196" marker-end="url(#peg1-ah)" />
      <path class="l" d="M350 77 H376" marker-end="url(#peg1-ah)" />
      <path class="l" d="M530 77 H556" marker-end="url(#peg1-ah)" />

      <path class="l" d="M610 114 V140 H485 V166" marker-end="url(#peg1-ah)" />
      <path class="l" d="M650 114 V166" marker-end="url(#peg1-ah)" />

      <rect class="n-tip" x="400" y="170" width="170" height="56" rx="6" />
      <text class="t-sm t-b t-on-tip" x="485" y="190">Evet: tut</text>
      <text class="t-xs t-on-tip" x="485" y="210">yeni taban bu olur</text>

      <rect class="n-warn" x="590" y="170" width="120" height="56" rx="6" />
      <text class="t-sm t-b t-on-warn" x="650" y="190">Hayır: geri al</text>
      <text class="t-xs t-on-warn" x="650" y="210">eski sürüme dön</text>

      <path class="l l-dash" d="M650 226 V255 H485" />
      <path class="l l-dash" d="M485 226 V255 H275 V118" marker-end="url(#peg1-ah)" />
      <text class="t-xs t-muted" x="380" y="272">sonraki deneme</text>

      <rect class="n-ghost" x="20" y="160" width="230" height="74" rx="6" />
      <text class="t-sm t-b" x="135" y="180">Durma koşulu</text>
      <text class="t-xs t-muted" x="135" y="200">hedef puana ulaşıldı ya da</text>
      <text class="t-xs t-muted" x="135" y="218">denemeler fark yaratmıyor</text>
    </svg>
  </DiagramFrame>
</template>
