<template>
  <DiagramFrame caption="Araç kullanan dil modeli ajanının döngüsü. Model her turda bir sonraki adıma karar verir: ya bir araç çağırır ya da son cevabı yazar. Aracı modelin kendisi değil, onu saran program çalıştırır; sonuç gözlem olarak modele geri verilir. Adım sınırı ve izin denetimi bu programın işidir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="yzh4-title yzh4-desc">
      <title id="yzh4-title">Araç kullanan büyük dil modeli ajanının döngüsü</title>
      <desc id="yzh4-desc">Soldaki görev kutusundan dil modeli kutusuna ok gider. Dil modelinden sağdaki araç kutusuna araç çağrısı oku, araçtan modele geri dönen gözlem oku vardır. Model ve araç, ajan programını gösteren kesikli bir çerçevenin içindedir. Modelden aşağıdaki son cevap kutusuna bir ok iner.</desc>
      <defs>
        <marker id="yzh4-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzh4-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzh4-ah-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="190" y="10" width="520" height="180" rx="10" />
      <text class="t-xs t-muted t-end" x="698" y="176">ajan programı: adım sınırı, izinler, kayıt</text>

      <rect class="n" x="20" y="40" width="130" height="56" rx="6" />
      <text class="t-b" x="85" y="60">Görev</text>
      <text class="t-xs t-muted" x="85" y="78">kullanıcıdan</text>

      <rect class="n-accent" x="210" y="30" width="200" height="76" rx="6" />
      <text class="t-b t-on-accent" x="310" y="54">Dil modeli (LLM)</text>
      <text class="t-xs t-on-accent" x="310" y="76">düşün: sıradaki adım ne?</text>
      <text class="t-xs t-on-accent" x="310" y="90">araç mı, cevap mı?</text>

      <rect class="n-info" x="520" y="30" width="170" height="76" rx="6" />
      <text class="t-b t-on-info" x="605" y="54">Araç</text>
      <text class="t-xs t-on-info" x="605" y="76">arama, hesap,</text>
      <text class="t-xs t-on-info" x="605" y="90">dosya, API</text>

      <path class="l" d="M150 68 H206" marker-end="url(#yzh4-ah)" />
      <path class="l-accent" d="M410 60 H516" marker-end="url(#yzh4-ah-accent)" />
      <text class="t-xs t-accent" x="465" y="48">araç çağrısı</text>
      <path class="l" d="M605 106 V146 H360 V110" marker-end="url(#yzh4-ah)" />
      <text class="t-xs t-muted" x="482" y="134">gözlem: aracın sonucu</text>

      <path class="l-tip" d="M260 106 V216" marker-end="url(#yzh4-ah-tip)" />
      <text class="t-xs t-tip t-start" x="268" y="160">iş bitti</text>

      <rect class="n-tip" x="180" y="220" width="200" height="50" rx="6" />
      <text class="t-b t-on-tip" x="280" y="238">Son cevap</text>
      <text class="t-xs t-on-tip" x="280" y="256">kullanıcıya döner</text>
    </svg>
  </DiagramFrame>
</template>
