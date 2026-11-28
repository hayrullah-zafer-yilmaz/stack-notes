<template>
  <DiagramFrame caption="Talimat ayarı verisi çoğu zaman var olan etiketli veri kümelerinden üretilir. Tek bir etiketli örnek, elle yazılmış birkaç şablonla birkaç farklı talimata dönüşür. FLAN'da her veri kümesi için on şablon yazıldı ve bunların bir kısmı görevi ters çevirdi: etiketten metin üretmeyi istedi.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="lmm9-title lmm9-desc">
      <title id="lmm9-title">Etiketli bir örnekten şablonlarla talimat örnekleri üretmek</title>
      <desc id="lmm9-desc">Solda bir duygu analizi örneği: metin ve olumsuz etiketi. Ortada üç şablon: duygunun olumlu mu olumsuz mu olduğunu soran, yazanın memnun olup olmadığını soran ve olumsuz bir yorum yazmayı isteyen ters çevrilmiş şablon. Sağda bu şablonlardan çıkan talimat ve cevap çiftleri.</desc>
      <defs>
        <marker id="lmm9-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="95" width="180" height="100" rx="6" />
      <text class="t-sm t-b" x="110" y="115">Etiketli örnek</text>
      <text class="t-xs" x="110" y="138">metin: Yemekler soğuk</text>
      <text class="t-xs" x="110" y="154">geldi, bir daha…</text>
      <text class="t-xs t-b" x="110" y="176">etiket: olumsuz</text>

      <rect class="n-info" x="250" y="30" width="250" height="60" rx="6" />
      <text class="t-sm t-b t-on-info" x="375" y="50">Şablon 1</text>
      <text class="t-xs t-on-info" x="375" y="70">Duygusu olumlu mu, olumsuz mu?</text>

      <rect class="n-info" x="250" y="115" width="250" height="60" rx="6" />
      <text class="t-sm t-b t-on-info" x="375" y="135">Şablon 2</text>
      <text class="t-xs t-on-info" x="375" y="155">Yazan kişi memnun mu?</text>

      <rect class="n-warn" x="250" y="200" width="250" height="60" rx="6" />
      <text class="t-sm t-b t-on-warn" x="375" y="220">Şablon 3: ters çevrilmiş</text>
      <text class="t-xs t-on-warn" x="375" y="240">Olumsuz bir yorum yazın.</text>

      <path class="l" d="M200 145 C 225 145, 225 60, 246 60" marker-end="url(#lmm9-ah)" />
      <path class="l" d="M200 145 H246" marker-end="url(#lmm9-ah)" />
      <path class="l" d="M200 145 C 225 145, 225 230, 246 230" marker-end="url(#lmm9-ah)" />

      <rect class="n-accent" x="550" y="95" width="150" height="100" rx="6" />
      <text class="t-sm t-b t-on-accent" x="625" y="115">Eğitim örnekleri</text>
      <text class="t-xs t-on-accent" x="625" y="138">talimat → cevap</text>
      <text class="t-xs t-on-accent" x="625" y="156">üç farklı soru,</text>
      <text class="t-xs t-on-accent" x="625" y="174">tek etiket</text>

      <path class="l" d="M500 60 C 525 60, 525 145, 546 145" marker-end="url(#lmm9-ah)" />
      <path class="l" d="M500 145 H546" marker-end="url(#lmm9-ah)" />
      <path class="l" d="M500 230 C 525 230, 525 145, 546 145" marker-end="url(#lmm9-ah)" />
    </svg>
  </DiagramFrame>
</template>
