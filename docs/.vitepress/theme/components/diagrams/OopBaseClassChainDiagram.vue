<template>
  <DiagramFrame caption="Her sınıfın bir taban sınıfı vardır ve zincir her zaman System.Object'te biter. Kaleci Oyuncu'dan, Oyuncu açıkça bir şey yazılmadığı için Object'ten türer. ArgumentNullException dört katlı bir zincirle, Int32 ise ValueType üzerinden Object'e bağlanır. Tabanı olmayan tek sınıf Object'tir; onun BaseType değeri null'dır.">
    <svg viewBox="0 0 720 400" role="img" aria-labelledby="c313a-title c313a-desc">
      <title id="c313a-title">Taban sınıf zincirleri ve kök sınıf Object</title>
      <desc id="c313a-desc">En üstte Object kutusu. Altında dört sütun var ve her sütunun en üstündeki kutu ortak bir çizgiyle Object'e bağlanır. Birinci sütun: Oyuncu, altında Kaleci. İkinci sütun: Exception, SystemException, ArgumentException, ArgumentNullException. Üçüncü sütun: ValueType, altında Int32. Dördüncü sütun: String ve yanında bir not: tabanı olmayan tek sınıf Object. Oklar her zaman alttaki sınıftan üstteki taban sınıfa doğrudur.</desc>
      <defs>
        <marker id="c313a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="280" y="16" width="160" height="40" rx="6" />
      <text class="t-sm t-mono t-b" x="360" y="36">System.Object</text>

      <path class="l" d="M360 80 V60" marker-end="url(#c313a-ah)" />
      <path class="l" d="M95 100 V80 H625 V100" />
      <path class="l" d="M275 80 V100" />
      <path class="l" d="M455 80 V100" />

      <rect class="n-accent" x="20" y="100" width="150" height="36" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="95" y="118">Oyuncu</text>
      <path class="l" d="M95 170 V140" marker-end="url(#c313a-ah)" />
      <rect class="n-accent" x="20" y="170" width="150" height="36" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="95" y="188">Kaleci</text>

      <rect class="n-info" x="190" y="100" width="170" height="36" rx="6" />
      <text class="t-sm t-mono t-on-info" x="275" y="118">Exception</text>
      <path class="l" d="M275 170 V140" marker-end="url(#c313a-ah)" />
      <rect class="n-info" x="190" y="170" width="170" height="36" rx="6" />
      <text class="t-sm t-mono t-on-info" x="275" y="188">SystemException</text>
      <path class="l" d="M275 240 V210" marker-end="url(#c313a-ah)" />
      <rect class="n-info" x="190" y="240" width="170" height="36" rx="6" />
      <text class="t-xs t-mono t-on-info" x="275" y="258">ArgumentException</text>
      <path class="l" d="M275 310 V280" marker-end="url(#c313a-ah)" />
      <rect class="n-info" x="190" y="310" width="170" height="36" rx="6" />
      <text class="t-xs t-mono t-on-info" x="275" y="328">ArgumentNullException</text>

      <rect class="n-plain" x="380" y="100" width="150" height="36" rx="6" />
      <text class="t-sm t-mono" x="455" y="118">ValueType</text>
      <path class="l" d="M455 170 V140" marker-end="url(#c313a-ah)" />
      <rect class="n-plain" x="380" y="170" width="150" height="36" rx="6" />
      <text class="t-sm t-mono" x="455" y="188">Int32 (int)</text>

      <rect class="n-info" x="550" y="100" width="150" height="36" rx="6" />
      <text class="t-sm t-mono t-on-info" x="625" y="118">String</text>

      <rect class="n-ghost" x="550" y="170" width="150" height="64" rx="6" />
      <text class="t-xs" x="625" y="192">tabanı olmayan</text>
      <text class="t-xs" x="625" y="208">tek sınıf Object;</text>
      <text class="t-xs t-mono" x="625" y="224">BaseType == null</text>

      <rect class="n-accent" x="400" y="290" width="14" height="14" rx="3" />
      <text class="t-xs t-start" x="420" y="297">sizin yazdığınız sınıflar</text>
      <rect class="n-info" x="400" y="314" width="14" height="14" rx="3" />
      <text class="t-xs t-start" x="420" y="321">.NET'in sınıfları</text>
      <rect class="n-plain" x="400" y="338" width="14" height="14" rx="3" />
      <text class="t-xs t-start" x="420" y="345">değer türleri ve onların tabanı</text>
      <text class="t-xs t-muted t-start" x="400" y="378">ok: türetilmiş sınıftan taban sınıfa</text>
    </svg>
  </DiagramFrame>
</template>
