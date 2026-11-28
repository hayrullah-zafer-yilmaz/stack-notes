<template>
  <DiagramFrame caption="Modüler RAG'in modül haritası (Gao ve arkadaşları, 2024). Üstteki beş modül bir sorgunun geçtiği aşamalardır; her birinin altında alt modüller ve operatörler durur. Alttaki düzenleme modülü hiçbir aşamanın yerine geçmez; hangi akışın seçileceğine, ne zaman getirilip ne zaman durulacağına ve dalların nasıl birleştirileceğine karar verir. Kutulardaki örnekler makaledeki listenin kısaltılmış halidir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="r10a-title r10a-desc">
      <title id="r10a-title">Modüler RAG: beş aşama modülü ve düzenleme modülü</title>
      <desc id="r10a-desc">Soldan sağa beş kutu: indeksleme, getirme öncesi, getirme, getirme sonrası ve üretim. Her kutuda o modülün alt modülleri yazar. Altta bütün genişlikte bir düzenleme kutusu vardır; kesikli oklar düzenleme kutusundan her modüle çıkar. Düzenleme kutusunda yönlendirme, zamanlama ve birleştirme yazar.</desc>
      <defs>
        <marker id="r10a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="r10a-ah2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="14" y="30" width="124" height="140" rx="8" />
      <text class="t-sm t-b" x="76" y="54">İndeksleme</text>
      <text class="t-xs t-muted" x="76" y="86">parça iyileştirme</text>
      <text class="t-xs t-muted" x="76" y="106">üst veri ekleme</text>
      <text class="t-xs t-muted" x="76" y="126">hiyerarşik / graf</text>

      <path class="l" d="M138 100 H154" marker-end="url(#r10a-ah)" />

      <rect class="n-info" x="156" y="30" width="124" height="140" rx="8" />
      <text class="t-sm t-b t-on-info" x="218" y="54">Getirme öncesi</text>
      <text class="t-xs t-on-info" x="218" y="86">sorgu genişletme</text>
      <text class="t-xs t-on-info" x="218" y="106">sorgu dönüştürme</text>
      <text class="t-xs t-on-info" x="218" y="126">sorgu kurma</text>

      <path class="l" d="M280 100 H296" marker-end="url(#r10a-ah)" />

      <rect class="n-info" x="298" y="30" width="124" height="140" rx="8" />
      <text class="t-sm t-b t-on-info" x="360" y="54">Getirme</text>
      <text class="t-xs t-on-info" x="360" y="86">seyrek / yoğun</text>
      <text class="t-xs t-on-info" x="360" y="106">hibrit getirici</text>
      <text class="t-xs t-on-info" x="360" y="126">getirici ince ayarı</text>

      <path class="l" d="M422 100 H438" marker-end="url(#r10a-ah)" />

      <rect class="n-info" x="440" y="30" width="124" height="140" rx="8" />
      <text class="t-sm t-b t-on-info" x="502" y="54">Getirme sonrası</text>
      <text class="t-xs t-on-info" x="502" y="86">yeniden sıralama</text>
      <text class="t-xs t-on-info" x="502" y="106">sıkıştırma</text>
      <text class="t-xs t-on-info" x="502" y="126">seçme</text>

      <path class="l" d="M564 100 H580" marker-end="url(#r10a-ah)" />

      <rect class="n-tip" x="582" y="30" width="124" height="140" rx="8" />
      <text class="t-sm t-b t-on-tip" x="644" y="54">Üretim</text>
      <text class="t-xs t-on-tip" x="644" y="86">üretici ince ayarı</text>
      <text class="t-xs t-on-tip" x="644" y="106">doğrulama</text>

      <path class="l-accent l-dash" d="M76 220 V174" marker-end="url(#r10a-ah2)" />
      <path class="l-accent l-dash" d="M218 220 V174" marker-end="url(#r10a-ah2)" />
      <path class="l-accent l-dash" d="M360 220 V174" marker-end="url(#r10a-ah2)" />
      <path class="l-accent l-dash" d="M502 220 V174" marker-end="url(#r10a-ah2)" />
      <path class="l-accent l-dash" d="M644 220 V174" marker-end="url(#r10a-ah2)" />

      <rect class="n-accent" x="14" y="220" width="692" height="64" rx="8" />
      <text class="t-sm t-b t-on-accent" x="360" y="240">Düzenleme (orchestration)</text>
      <text class="t-xs t-on-accent" x="360" y="264">yönlendirme: hangi akış?  ·  zamanlama: ne zaman getir, ne zaman dur?  ·  birleştirme: dalları birleştir</text>

      <text class="t-xs t-muted" x="360" y="16">bir sorgunun geçtiği aşamalar</text>
      <text class="t-xs t-muted t-start" x="86" y="198">akışı yöneten modül</text>
    </svg>
  </DiagramFrame>
</template>
