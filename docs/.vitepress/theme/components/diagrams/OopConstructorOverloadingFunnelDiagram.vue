<template>
  <DiagramFrame caption="Solda iki yapıcı alanlara ayrı ayrı yazıyor; süre alan ikinci yapıcı doğrulamayı atlıyor ve 09.00'da başlayıp 08.30'da biten bir randevu oluşuyor. Sağda ikinci yapıcı this(...) ile birinciye devrediyor: Her kurulum yolu aynı doğrulamadan geçiyor ve hatalı randevular reddediliyor.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="c503b-title c503b-desc">
      <title id="c503b-title">Zincirsiz yapıcılarda yan kapı, zincirli yapıcılarda tek kapı</title>
      <desc id="c503b-desc">İki panel. Sol panelde 1. yapıcı doğrulamadan geçip alanlara ulaşıyor, 2. yapıcı ise kesik kırmızı bir okla doğrulamayı atlayıp doğrudan alanlara yazıyor. Sağ panelde 2. yapıcı this(...) okuyla 1. yapıcıya bağlanıyor; tek yol doğrulamadan alanlara iniyor.</desc>
      <defs>
        <marker id="c503b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c503b-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c503b-aha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="180" y="16">Zincirsiz: iki ayrı kapı</text>
      <text class="t-sm t-b" x="540" y="16">Zincirli: tek kapı</text>
      <path class="l l-thin l-dash" d="M360 8 V282" />

      <rect class="n" x="20" y="36" width="140" height="46" rx="6" />
      <text class="t-xs t-b" x="90" y="52">1. yapıcı</text>
      <text class="t-xs t-mono" x="90" y="70">(baslangic, bitis)</text>

      <rect class="n" x="200" y="36" width="140" height="46" rx="6" />
      <text class="t-xs t-b" x="270" y="52">2. yapıcı</text>
      <text class="t-xs t-mono" x="270" y="70">(baslangic, dakika)</text>

      <path class="l" d="M90 82 V118" marker-end="url(#c503b-ah)" />
      <rect class="n-tip" x="20" y="122" width="140" height="46" rx="6" />
      <text class="t-xs t-b t-on-tip" x="90" y="138">doğrulama</text>
      <text class="t-xs t-mono t-on-tip" x="90" y="156">bitis &gt; baslangic</text>
      <path class="l" d="M90 168 V206" marker-end="url(#c503b-ah)" />

      <path class="l-danger l-dash" d="M270 82 V206" marker-end="url(#c503b-ahd)" />
      <text class="t-xs t-danger t-start" x="278" y="144">doğrulamasız</text>

      <rect class="n-strong" x="20" y="210" width="320" height="40" rx="6" />
      <text class="t-sm" x="180" y="230">Baslangic ve Bitis alanları</text>
      <text class="t-xs t-danger" x="180" y="272">09:00-08:30 oluştu</text>

      <rect class="n" x="380" y="36" width="140" height="46" rx="6" />
      <text class="t-xs t-b" x="450" y="52">1. yapıcı</text>
      <text class="t-xs t-mono" x="450" y="70">(baslangic, bitis)</text>

      <rect class="n" x="560" y="36" width="140" height="46" rx="6" />
      <text class="t-xs t-b" x="630" y="52">2. yapıcı</text>
      <text class="t-xs t-mono" x="630" y="70">(baslangic, dakika)</text>

      <path class="l-accent" d="M560 59 H524" marker-end="url(#c503b-aha)" />
      <text class="t-xs t-mono t-accent" x="540" y="96">this(...)</text>

      <path class="l" d="M450 82 V118" marker-end="url(#c503b-ah)" />
      <rect class="n-tip" x="380" y="122" width="140" height="46" rx="6" />
      <text class="t-xs t-b t-on-tip" x="450" y="138">doğrulama</text>
      <text class="t-xs t-mono t-on-tip" x="450" y="156">bitis &gt; baslangic</text>
      <path class="l" d="M450 168 V206" marker-end="url(#c503b-ah)" />

      <rect class="n-strong" x="380" y="210" width="320" height="40" rx="6" />
      <text class="t-sm" x="540" y="230">Baslangic ve Bitis alanları</text>
      <text class="t-xs t-tip" x="540" y="272">-30 dakika ve gece yarısını aşan süre reddedildi</text>
    </svg>
  </DiagramFrame>
</template>
