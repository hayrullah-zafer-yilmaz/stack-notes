<template>
  <DiagramFrame caption="Ayraçlı bir prompt'un parçaları. Talimat, işlenecek veriye ayraçların adıyla başvurur: &quot;belge etiketleri arasındaki metin&quot;. Ayraçlar verinin nerede başlayıp bittiğini gösterir; böylece model belgedeki cümleleri talimat sanmaz ve soruyu belgenin bir parçası sanmaz. Bu ayrım güçlü bir ipucudur, ama bir duvar değildir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="pec5-title pec5-desc">
      <title id="pec5-title">Talimat, ayraçlı veri ve soru</title>
      <desc id="pec5-desc">Yukarıdan aşağı üç kutu. Üstte talimat kutusu: belge etiketleri arasındaki metne dayanarak soruyu cevapla. Ortada kesik çizgili bir çerçeve içinde belge açılış etiketi, belge metni ve kapanış etiketi; çerçevenin yanında "veri: izlenmez, okunur" notu. Altta soru kutusu. Talimattan belge çerçevesine "adıyla başvurur" diye bir ok.</desc>
      <defs>
        <marker id="pec5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="60" y="20" width="440" height="56" rx="6" />
      <text class="t-sm t-b t-on-accent" x="280" y="40">Talimat</text>
      <text class="t-xs t-mono t-on-accent" x="280" y="60">belge etiketleri arasındaki metne dayanarak cevapla</text>

      <rect class="n-ghost" x="60" y="96" width="440" height="120" rx="6" />
      <text class="t-sm t-mono t-b t-start" x="80" y="118">&lt;belge&gt;</text>
      <text class="t-xs t-mono t-start t-muted" x="96" y="144">İade süresi teslimden itibaren 14 gündür.</text>
      <text class="t-xs t-mono t-start t-muted" x="96" y="164">Kullanılmış ürünler iade edilemez.</text>
      <text class="t-sm t-mono t-b t-start" x="80" y="198">&lt;/belge&gt;</text>

      <rect class="n-info" x="60" y="236" width="440" height="48" rx="6" />
      <text class="t-sm t-b t-on-info" x="280" y="252">Soru</text>
      <text class="t-xs t-mono t-on-info" x="280" y="270">Ayakkabıyı 10 gün sonra iade edebilir miyim?</text>

      <path class="l-accent" d="M500 48 H600 V156 H504" marker-end="url(#pec5-ah)" />
      <text class="t-xs t-accent t-start" x="608" y="98">adıyla</text>
      <text class="t-xs t-accent t-start" x="608" y="114">başvurur</text>
      <text class="t-xs t-muted t-start" x="608" y="180">veri:</text>
      <text class="t-xs t-muted t-start" x="608" y="196">okunur,</text>
      <text class="t-xs t-muted t-start" x="608" y="212">izlenmez</text>
    </svg>
  </DiagramFrame>
</template>
