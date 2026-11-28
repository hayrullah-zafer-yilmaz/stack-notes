<template>
  <DiagramFrame caption="Çok modlu RAG'de iki temel yol. Üstte her şey metne çevrilir: görüntülere altyazı yazılır, taranmış sayfalar OCR'dan geçer, ses ve video yazıya dökülür; sonra sıradan bir metin RAG hattı çalışır. Altta her mod kendi kodlayıcısıyla vektöre çevrilir; metin ve görüntüyü aynı uzaya koyan modeller sorgunun doğrudan görüntülerle karşılaştırılmasını sağlar. Sonuç listeleri birleştirilir ve aslı görebilen bir model cevabı üretir. Gerçek sistemler çoğu zaman ikisini karıştırır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="r11e-title r11e-desc">
      <title id="r11e-title">Metne çevirmek ya da her modu kendi uzayında aramak</title>
      <desc id="r11e-desc">Solda görüntü, tablo, ses ve video kaynakları. Üst yol: metne çevirme kutusu (altyazı, OCR, transkript), metin gömme, tek metin indeksi ve LLM. Alt yol: mod başına kodlayıcılar (ortak uzay), mod başına indeksler, sonuçları birleştirme ve görüntü de okuyabilen bir dil modeli.</desc>
      <defs>
        <marker id="r11e-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="14" y="90" width="100" height="120" rx="8" />
      <text class="t-sm t-b" x="64" y="112">Kaynaklar</text>
      <text class="t-xs" x="64" y="134">görüntü</text>
      <text class="t-xs" x="64" y="152">tablo</text>
      <text class="t-xs" x="64" y="170">ses</text>
      <text class="t-xs" x="64" y="188">video</text>

      <text class="t-xs t-b t-info t-start" x="140" y="28">A) her şeyi metne çevir</text>
      <path class="l" d="M114 120 L140 70" marker-end="url(#r11e-ah)" />
      <rect class="n-info" x="142" y="40" width="150" height="60" rx="8" />
      <text class="t-xs t-b t-on-info" x="217" y="60">metne çevirme</text>
      <text class="t-xs t-on-info" x="217" y="76">altyazı, OCR,</text>
      <text class="t-xs t-on-info" x="217" y="90">transkript</text>
      <path class="l" d="M292 70 H316" marker-end="url(#r11e-ah)" />
      <rect class="n-info" x="320" y="48" width="110" height="44" rx="8" />
      <text class="t-xs t-on-info" x="375" y="74">metin gömme</text>
      <path class="l" d="M430 70 H454" marker-end="url(#r11e-ah)" />
      <rect class="n-info" x="458" y="48" width="110" height="44" rx="8" />
      <text class="t-xs t-on-info" x="513" y="74">tek metin indeksi</text>
      <path class="l" d="M568 70 H592" marker-end="url(#r11e-ah)" />
      <rect class="n-tip" x="596" y="48" width="110" height="44" rx="8" />
      <text class="t-xs t-b t-on-tip" x="651" y="74">LLM</text>

      <text class="t-xs t-b t-accent t-start" x="140" y="196">B) her modu kendi vektörüyle ara</text>
      <path class="l" d="M114 180 L140 238" marker-end="url(#r11e-ah)" />
      <rect class="n-accent" x="142" y="208" width="150" height="60" rx="8" />
      <text class="t-xs t-b t-on-accent" x="217" y="228">mod kodlayıcıları</text>
      <text class="t-xs t-on-accent" x="217" y="244">ortak uzay</text>
      <text class="t-xs t-on-accent" x="217" y="258">(CLIP benzeri)</text>
      <path class="l" d="M292 238 H316" marker-end="url(#r11e-ah)" />
      <rect class="n-accent" x="320" y="216" width="110" height="44" rx="8" />
      <text class="t-xs t-on-accent" x="375" y="242">mod başına indeks</text>
      <path class="l" d="M430 238 H454" marker-end="url(#r11e-ah)" />
      <rect class="n-accent" x="458" y="216" width="110" height="44" rx="8" />
      <text class="t-xs t-on-accent" x="513" y="235">listeleri</text>
      <text class="t-xs t-on-accent" x="513" y="250">birleştir</text>
      <path class="l" d="M568 238 H592" marker-end="url(#r11e-ah)" />
      <rect class="n-tip" x="596" y="216" width="110" height="44" rx="8" />
      <text class="t-xs t-b t-on-tip" x="651" y="235">çok modlu</text>
      <text class="t-xs t-on-tip" x="651" y="250">model</text>

      <path class="l l-thin l-dash" d="M513 92 V150 H651 V214" marker-end="url(#r11e-ah)" />
      <text class="t-xs t-muted" x="582" y="144">karma: metinle ara, aslını ver</text>
    </svg>
  </DiagramFrame>
</template>
