<template>
  <DiagramFrame caption="Bağlam penceresi girdiyi ve üretilecek çıktıyı birlikte taşır. Örnekteki model 200.000 token'lık bir pencereye sahiptir. Birinci istekte 150.000 token'lık girdi ve 32.000 token'lık çıktı sınırı pencereye sığar. İkinci istekte girdi 180.000 token'a çıktığı için aynı çıktı sınırı pencereyi 12.000 token aşar. Sayılar örnek amaçlıdır.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="lmh8-title lmh8-desc">
      <title id="lmh8-title">Girdi ve çıktı sınırının bağlam penceresini paylaşması</title>
      <desc id="lmh8-desc">İki yatay çubuk vardır. Üstteki çubukta 150K girdi, 32K çıktı sınırı ve 18K boş alan 200K'lık pencerenin içinde kalır. Alttaki çubukta 180K girdi ve 32K çıktı sınırı vardır; çıktının son 12K'lık kısmı kesikli pencere sınırının dışına taşar ve kırmızıyla işaretlidir.</desc>

      <path class="l-danger l-dash" d="M600 34 V214" />
      <text class="t-xs t-danger t-b" x="600" y="24">bağlam sınırı: 200K</text>

      <text class="t-sm t-b t-start" x="40" y="52">İstek 1: 150K + 32K = 182K ≤ 200K</text>
      <rect class="n-info" x="40" y="64" width="420" height="40" rx="4" />
      <text class="t-sm t-on-info" x="250" y="84">girdi: sistem, geçmiş, belgeler · 150K</text>
      <rect class="n-accent" x="460" y="64" width="90" height="40" rx="4" />
      <text class="t-xs t-on-accent" x="505" y="84">çıktı 32K</text>
      <rect class="n-ghost" x="550" y="64" width="50" height="40" rx="4" />
      <text class="t-xs t-muted" x="575" y="84">18K</text>
      <text class="t-sm t-tip t-b t-start" x="612" y="84">sığar</text>

      <text class="t-sm t-b t-start" x="40" y="142">İstek 2: 180K + 32K = 212K &gt; 200K</text>
      <rect class="n-info" x="40" y="154" width="504" height="40" rx="4" />
      <text class="t-sm t-on-info" x="292" y="174">girdi: sistem, geçmiş, belgeler · 180K</text>
      <rect class="n-accent" x="544" y="154" width="56" height="40" rx="4" />
      <text class="t-xs t-on-accent" x="572" y="174">20K</text>
      <rect class="n-danger" x="600" y="154" width="34" height="40" rx="4" />
      <text class="t-xs t-on-danger" x="617" y="174">12K</text>
      <text class="t-sm t-danger t-b t-start" x="644" y="174">taşar</text>

      <text class="t-xs t-muted t-start" x="40" y="226">Çıktı sınırı, pencerede çıktı için ayrılan en büyük paydır. Girdi büyüdükçe çıktıya kalan yer küçülür.</text>
    </svg>
  </DiagramFrame>
</template>
