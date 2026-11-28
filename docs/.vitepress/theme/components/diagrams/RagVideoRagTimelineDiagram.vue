<template>
  <DiagramFrame caption="Bir videonun zaman çizelgesi üzerinde paralel izler. Saniyede bir alınan karelerin renk değişimi sahne sınırlarını verir. Her sahnenin ortasından bir anahtar kare seçilir; konuşma metni ve ekran yazısı (OCR) zamanlarına göre sahnelere dağıtılır. Arama birimi sahnedir: sahnenin altyazısı, ekran yazısı ve konuşması tek bir kayıt olur. Getirilen sahnenin zaman aralığı cevapta atıf olarak gösterilir. Değerler sayfadaki Python örneğinden alındı.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="r11i-title r11i-desc">
      <title id="r11i-title">Video izleri: kareler, sahneler, transkript ve OCR</title>
      <desc id="r11i-desc">Yatay eksen 0 ile 12 saniye arası. En üstte on iki kare; ilk dördü, ortadaki dördü ve son dördü farklı tonlarda. Altında üç sahne: 0-4, 4-8 ve 8-12 saniye. Anahtar kareler 2., 6. ve 10. saniyede. Transkript izinde üç bölüm: eğitimin konusu, fişi çek kapağı aç, filtre sayacını sıfırla. OCR izinde birinci sahnede başlık, üçüncü sahnede Bakım, Sayacı sıfırla yazısı var. Üçüncü sahne kesikli bir çerçeveyle vurgulanmış ve altında atıf 00:08-00:12 yazıyor.</desc>

      <text class="t-xs t-b t-start" x="10" y="56">kareler</text>
      <text class="t-xs t-b t-start" x="10" y="98">sahneler</text>
      <text class="t-xs t-b t-start" x="10" y="134">anahtar kare</text>
      <text class="t-xs t-b t-start" x="10" y="168">transkript</text>
      <text class="t-xs t-b t-start" x="10" y="206">OCR</text>

      <rect class="n-info" x="121" y="40" width="44" height="24" rx="3" />
      <rect class="n-info" x="168" y="40" width="44" height="24" rx="3" />
      <rect class="n-info" x="214" y="40" width="44" height="24" rx="3" />
      <rect class="n-info" x="261" y="40" width="44" height="24" rx="3" />
      <rect class="n-strong" x="308" y="40" width="44" height="24" rx="3" />
      <rect class="n-strong" x="354" y="40" width="44" height="24" rx="3" />
      <rect class="n-strong" x="401" y="40" width="44" height="24" rx="3" />
      <rect class="n-strong" x="448" y="40" width="44" height="24" rx="3" />
      <rect class="n-accent" x="494" y="40" width="44" height="24" rx="3" />
      <rect class="n-accent" x="541" y="40" width="44" height="24" rx="3" />
      <rect class="n-accent" x="588" y="40" width="44" height="24" rx="3" />
      <rect class="n-accent" x="634" y="40" width="44" height="24" rx="3" />

      <rect class="n-info" x="121" y="80" width="184" height="28" rx="5" />
      <text class="t-xs t-on-info" x="213" y="98">sahne 1</text>
      <rect class="n-strong" x="308" y="80" width="184" height="28" rx="5" />
      <text class="t-xs" x="400" y="98">sahne 2</text>
      <rect class="n-accent" x="494" y="80" width="184" height="28" rx="5" />
      <text class="t-xs t-on-accent" x="586" y="98">sahne 3</text>

      <circle class="dot dot-accent" cx="213" cy="130" r="5" />
      <circle class="dot dot-accent" cx="400" cy="130" r="5" />
      <circle class="dot dot-accent" cx="586" cy="130" r="5" />

      <rect class="n" x="121" y="152" width="163" height="26" rx="5" />
      <text class="t-xs" x="202" y="169">eğitimin konusu</text>
      <rect class="n" x="308" y="152" width="176" height="26" rx="5" />
      <text class="t-xs" x="396" y="169">fişi çek, kapağı aç</text>
      <rect class="n" x="494" y="152" width="163" height="26" rx="5" />
      <text class="t-xs" x="575" y="169">filtre sayacını sıfırla</text>

      <rect class="n" x="121" y="190" width="184" height="26" rx="5" />
      <text class="t-xs" x="213" y="207">Filtre Değişimi - Eğitim 3</text>
      <text class="t-xs t-muted" x="400" y="207">(yazı yok)</text>
      <rect class="n" x="494" y="190" width="184" height="26" rx="5" />
      <text class="t-xs" x="586" y="207">Bakım &gt; Sayacı sıfırla</text>

      <path class="l-axis" d="M120 232 H680" />
      <path class="l l-thin" d="M120 228 V238 M307 228 V238 M493 228 V238 M680 228 V238" />
      <text class="t-xs t-muted" x="120" y="250">0 sn</text>
      <text class="t-xs t-muted" x="307" y="250">4</text>
      <text class="t-xs t-muted" x="493" y="250">8</text>
      <text class="t-xs t-muted" x="680" y="250">12</text>

      <rect class="n-ghost" x="488" y="32" width="196" height="190" rx="8" />
      <text class="t-xs t-b t-accent" x="586" y="270">getirilen sahne, atıf [00:08-00:12]</text>
    </svg>
  </DiagramFrame>
</template>
