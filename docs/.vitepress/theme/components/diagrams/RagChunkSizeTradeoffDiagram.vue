<template>
  <DiagramFrame caption="Parça boyutu iki karşıt isteği dengeler. Boyut küçüldükçe getirilen metnin daha büyük kısmı soruyla ilgilidir (kesinlik artar), ama cevap bölünebilir ve 'bu süre' gibi ifadeler neye işaret ettiğini kaybeder. Boyut büyüdükçe parça kendi başına anlaşılır kalır, ama ilgisiz metin, seyrelme ve dolan bağlam bütçesi gelir. İyi aralık belgeye ve soru türüne göre değişir ve ancak ölçerek bulunur.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="r05c-title r05c-desc">
      <title id="r05c-title">Küçük ve büyük parçanın dengesi</title>
      <desc id="r05c-desc">İki kama. Üstteki kama solda kalın, sağda incedir ve kesinlik ile odağı gösterir. Alttaki kama solda ince, sağda kalındır ve bağlamın bütünlüğünü gösterir. Altta soldan sağa parça boyutu ekseni. Ortada kesikli bir kutu, ölçerek bulunan aralığı işaretler. Sol altta küçük parçanın, sağ altta büyük parçanın sorunları yazar.</desc>
      <defs>
        <marker id="r05c-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="290" y="26" width="150" height="150" rx="8" />
      <text class="t-xs t-b t-accent" x="365" y="18">ölçerek bulunan aralık</text>

      <polygon class="n-info" points="60,36 660,74 660,78 60,104" />
      <text class="t-sm t-b t-on-info t-start" x="72" y="70">kesinlik ve odak</text>

      <polygon class="n-tip" points="60,140 660,104 660,170 60,144" />
      <text class="t-sm t-b t-on-tip t-end" x="648" y="140">bağlam ve bütünlük</text>

      <path class="l-axis" d="M60 196 H660" marker-end="url(#r05c-ah)" />
      <text class="t-sm t-start" x="60" y="212">küçük</text>
      <text class="t-sm t-end" x="652" y="212">büyük</text>
      <text class="t-sm t-b" x="365" y="212">parça boyutu</text>

      <text class="t-xs t-warn t-start" x="60" y="236">cevap bölünür; "bu süre" neyi anlatıyor?</text>
      <text class="t-xs t-warn t-end" x="660" y="236">ilgisiz metin, seyrelme, dolan bütçe</text>
    </svg>
  </DiagramFrame>
</template>
