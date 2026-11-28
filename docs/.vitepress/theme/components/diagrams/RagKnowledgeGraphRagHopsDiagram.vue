<template>
  <DiagramFrame caption="Bu sayfadaki örnek grafta Elif Kaya'dan başlayan alt graf. Sütunlar başlangıçtan kaç adım uzakta olunduğunu gösterir. Dört üçlülük bütçeyle seçilen kenarlar vurguludur; iki adım uzakta olduğu halde bütçeye sığmayan kenarlar kesiklidir; üç adım uzaktaki düğümler hiç alınmaz. Cevap için gereken yol (Elif Kaya, yöneticisi, Murat Demir, çalışır, Levent Ofisi) seçilen kenarların içindedir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="r10n-title r10n-desc">
      <title id="r10n-title">Varlıktan başlayan, adım ve bütçe sınırlı alt graf</title>
      <desc id="r10n-desc">Dört sütun. İlk sütunda Elif Kaya. İkinci sütunda bir adım uzaktaki Murat Demir ve Ödeme Ekibi. Üçüncü sütunda iki adım uzaktaki Levent Ofisi, Platform Ekibi, Ayşe Yılmaz ve Hızlı Ödeme. Dördüncü sütunda üç adım uzaktaki İstanbul ve Bulut Geçişi soluk çizilmiştir. Elif Kaya'dan Murat Demir'e ve Ödeme Ekibi'ne, Murat Demir'den Levent Ofisi'ne ve Platform Ekibi'ne giden kenarlar vurguludur; Ayşe Yılmaz ve Hızlı Ödeme kenarları kesiklidir.</desc>

      <text class="t-xs t-b t-muted" x="90" y="16">başlangıç</text>
      <text class="t-xs t-b t-muted" x="270" y="16">1 adım</text>
      <text class="t-xs t-b t-muted" x="450" y="16">2 adım</text>
      <text class="t-xs t-b t-muted" x="630" y="16">3 adım: alınmaz</text>

      <path class="l-accent" d="M150 150 L210 90" />
      <path class="l-accent" d="M150 150 L210 220" />
      <path class="l-accent" d="M330 90 L390 40" />
      <path class="l-accent" d="M330 90 L390 100" />
      <path class="l l-dash" d="M330 90 L390 160" />
      <path class="l l-dash" d="M330 220 L390 240" />
      <path class="l l-thin l-dash" d="M510 40 H570" />
      <path class="l l-thin l-dash" d="M510 100 H570" />

      <text class="t-xs t-accent" x="160" y="104">yöneticisi</text>
      <text class="t-xs t-accent" x="160" y="196">ekibi</text>
      <text class="t-xs t-accent" x="346" y="56">çalışır</text>
      <text class="t-xs t-accent" x="364" y="83">ekibi</text>
      <text class="t-xs t-muted" x="338" y="142">yöneticisi</text>
      <text class="t-xs t-muted" x="360" y="246">projesi</text>
      <text class="t-xs t-muted" x="540" y="30">şehri</text>
      <text class="t-xs t-muted" x="540" y="90">projesi</text>

      <rect class="n-accent" x="30" y="135" width="120" height="30" rx="6" />
      <text class="t-xs t-b t-on-accent" x="90" y="150">Elif Kaya</text>

      <rect class="n-info" x="210" y="75" width="120" height="30" rx="6" />
      <text class="t-xs t-on-info" x="270" y="90">Murat Demir</text>
      <rect class="n-info" x="210" y="205" width="120" height="30" rx="6" />
      <text class="t-xs t-on-info" x="270" y="220">Ödeme Ekibi</text>

      <rect class="n-info" x="390" y="25" width="120" height="30" rx="6" />
      <text class="t-xs t-on-info" x="450" y="40">Levent Ofisi</text>
      <rect class="n-info" x="390" y="85" width="120" height="30" rx="6" />
      <text class="t-xs t-on-info" x="450" y="100">Platform Ekibi</text>
      <rect class="n" x="390" y="145" width="120" height="30" rx="6" />
      <text class="t-xs" x="450" y="160">Ayşe Yılmaz</text>
      <rect class="n" x="390" y="225" width="120" height="30" rx="6" />
      <text class="t-xs" x="450" y="240">Hızlı Ödeme</text>

      <rect class="n-ghost" x="570" y="25" width="120" height="30" rx="6" />
      <text class="t-xs t-muted" x="630" y="40">İstanbul</text>
      <rect class="n-ghost" x="570" y="85" width="120" height="30" rx="6" />
      <text class="t-xs t-muted" x="630" y="100">Bulut Geçişi</text>

      <path class="l-accent" d="M570 200 H600" />
      <text class="t-xs t-start" x="608" y="200">bütçe 4: seçildi</text>
      <path class="l l-dash" d="M570 226 H600" />
      <text class="t-xs t-start" x="608" y="226">bütçe dışı</text>
      <text class="t-xs t-muted t-start" x="570" y="256">Ayşe Yılmaz soruyla</text>
      <text class="t-xs t-muted t-start" x="570" y="272">ilgisiz ama 2 adımda</text>
    </svg>
  </DiagramFrame>
</template>
