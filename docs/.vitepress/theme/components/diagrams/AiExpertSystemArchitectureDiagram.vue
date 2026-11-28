<template>
  <DiagramFrame caption="Bir uzman sistemin bileşenleri. Bilgi mühendisi alan uzmanıyla görüşüp onun bilgisini bilgi tabanına kurallar olarak yazar. Çıkarım motoru bu kuralları kullanıcının verdiği vaka bilgileriyle işletir. Açıklama birimi motorun izlediği yolu kaydeder ve kullanıcının neden ve nasıl sorularını cevaplar.">
    <svg viewBox="0 0 720 340" role="img" aria-labelledby="yzb10-title yzb10-desc">
      <title id="yzb10-title">Uzman sistemin mimarisi</title>
      <desc id="yzb10-desc">Solda alan uzmanı ve altında bilgi mühendisi vardır; uzmandan mühendise, mühendisten bilgi tabanına ok gider. Ortadaki kesikli çerçeve uzman sistemdir ve içinde üstten alta bilgi tabanı, çıkarım motoru ve açıklama birimi bulunur. Sağda kullanıcı arayüzü ve altında kullanıcı vardır. Çıkarım motoru ve açıklama birimi kullanıcı arayüzüyle çift yönlü oklarla bağlıdır.</desc>
      <defs>
        <marker id="yzb10-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzb10-ah-warn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-plain" x="20" y="40" width="150" height="56" rx="6" />
      <text class="t-b" x="95" y="60">Alan uzmanı</text>
      <text class="t-xs t-muted" x="95" y="80">ör. hekim, kimyager</text>

      <path class="l-warn" d="M95 96 V126" marker-end="url(#yzb10-ah-warn)" />
      <text class="t-xs t-warn t-start" x="103" y="111">görüşme</text>

      <rect class="n-warn" x="20" y="130" width="150" height="72" rx="6" />
      <text class="t-b t-on-warn" x="95" y="150">Bilgi mühendisi</text>
      <text class="t-xs t-on-warn" x="95" y="172">bilgiyi kurallara</text>
      <text class="t-xs t-on-warn" x="95" y="188">döker</text>

      <path class="l-warn" d="M170 150 H192 V78 H226" marker-end="url(#yzb10-ah-warn)" />

      <rect class="n-ghost" x="210" y="20" width="310" height="300" rx="10" />
      <text class="t-sm t-b t-muted" x="365" y="36">Uzman sistem</text>

      <rect class="n-info" x="230" y="50" width="270" height="64" rx="6" />
      <text class="t-b t-on-info" x="365" y="72">Bilgi tabanı</text>
      <text class="t-xs t-on-info" x="365" y="94">alan bilgisi: kurallar ve olgular</text>

      <path class="l" d="M365 114 V140" marker-start="url(#yzb10-ah)" marker-end="url(#yzb10-ah)" />

      <rect class="n-accent" x="230" y="144" width="270" height="64" rx="6" />
      <text class="t-b t-on-accent" x="365" y="166">Çıkarım motoru</text>
      <text class="t-xs t-on-accent" x="365" y="188">kuralları vaka bilgisiyle işletir</text>

      <path class="l" d="M365 208 V234" marker-end="url(#yzb10-ah)" />
      <text class="t-xs t-muted t-start" x="373" y="221">çıkarım izi</text>

      <rect class="n-tip" x="230" y="238" width="270" height="64" rx="6" />
      <text class="t-b t-on-tip" x="365" y="260">Açıklama birimi</text>
      <text class="t-xs t-on-tip" x="365" y="282">"neden?" ve "nasıl?" sorularına cevap</text>

      <rect class="n" x="540" y="144" width="165" height="64" rx="6" />
      <text class="t-b" x="622" y="166">Kullanıcı arayüzü</text>
      <text class="t-xs t-muted" x="622" y="188">soru ve cevap ekranı</text>

      <path class="l" d="M504 176 H536" marker-start="url(#yzb10-ah)" marker-end="url(#yzb10-ah)" />
      <path class="l" d="M504 270 H590 V212" marker-start="url(#yzb10-ah)" marker-end="url(#yzb10-ah)" />

      <path class="l" d="M660 208 V246" marker-start="url(#yzb10-ah)" marker-end="url(#yzb10-ah)" />
      <rect class="n-plain" x="600" y="250" width="105" height="52" rx="6" />
      <text class="t-b" x="652" y="270">Kullanıcı</text>
      <text class="t-xs t-muted" x="652" y="288">danışan kişi</text>
    </svg>
  </DiagramFrame>
</template>
