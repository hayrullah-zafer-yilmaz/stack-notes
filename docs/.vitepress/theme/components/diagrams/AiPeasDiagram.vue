<template>
  <DiagramFrame caption="Otonom bir taksi için PEAS tanımı. Bir ajan tasarlamadan önce dört şeyi yazarsınız: başarısını neyin ölçeceğini (P), hangi ortamda çalışacağını (E), hangi eyleyicilerle eyleyeceğini (A) ve hangi algılayıcılarla algılayacağını (S).">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="yzg9-title yzg9-desc">
      <title id="yzg9-title">Otonom taksi için PEAS tablosu</title>
      <desc id="yzg9-desc">Dört sütun yan yana durur: başarım ölçütü, ortam, eyleyiciler ve algılayıcılar. Her sütunun başlığının altında otonom taksi için dört ile altı arasında madde listelenir.</desc>

      <text class="t-lg" x="360" y="22">Otonom taksi için PEAS tanımı</text>

      <rect class="n-accent" x="20" y="44" width="165" height="36" rx="6" />
      <text class="t-b t-on-accent" x="102" y="62">P: Başarım ölçütü</text>
      <rect class="n" x="20" y="86" width="165" height="196" rx="6" />
      <text class="t-xs t-muted" x="102" y="104">(Performance)</text>
      <text class="t-xs" x="102" y="130">güvenli yolculuk</text>
      <text class="t-xs" x="102" y="156">hızlı varış</text>
      <text class="t-xs" x="102" y="182">kurallara uyum</text>
      <text class="t-xs" x="102" y="208">yolcu konforu</text>
      <text class="t-xs" x="102" y="234">az enerji harcama</text>

      <rect class="n-info" x="192" y="44" width="165" height="36" rx="6" />
      <text class="t-b t-on-info" x="274" y="62">E: Ortam</text>
      <rect class="n" x="192" y="86" width="165" height="196" rx="6" />
      <text class="t-xs t-muted" x="274" y="104">(Environment)</text>
      <text class="t-xs" x="274" y="130">yollar, kavşaklar</text>
      <text class="t-xs" x="274" y="156">diğer araçlar</text>
      <text class="t-xs" x="274" y="182">yayalar</text>
      <text class="t-xs" x="274" y="208">bisikletliler</text>
      <text class="t-xs" x="274" y="234">yolcular</text>
      <text class="t-xs" x="274" y="260">hava koşulları</text>

      <rect class="n-tip" x="364" y="44" width="165" height="36" rx="6" />
      <text class="t-b t-on-tip" x="446" y="62">A: Eyleyiciler</text>
      <rect class="n" x="364" y="86" width="165" height="196" rx="6" />
      <text class="t-xs t-muted" x="446" y="104">(Actuators)</text>
      <text class="t-xs" x="446" y="130">direksiyon</text>
      <text class="t-xs" x="446" y="156">gaz ve fren</text>
      <text class="t-xs" x="446" y="182">sinyal ve korna</text>
      <text class="t-xs" x="446" y="208">ekran, sesli mesaj</text>

      <rect class="n-warn" x="536" y="44" width="165" height="36" rx="6" />
      <text class="t-b t-on-warn" x="618" y="62">S: Algılayıcılar</text>
      <rect class="n" x="536" y="86" width="165" height="196" rx="6" />
      <text class="t-xs t-muted" x="618" y="104">(Sensors)</text>
      <text class="t-xs" x="618" y="130">kameralar</text>
      <text class="t-xs" x="618" y="156">radar, lidar</text>
      <text class="t-xs" x="618" y="182">GPS</text>
      <text class="t-xs" x="618" y="208">hız ve ivme ölçer</text>
      <text class="t-xs" x="618" y="234">mikrofon</text>
      <text class="t-xs" x="618" y="260">dokunmatik ekran</text>
    </svg>
  </DiagramFrame>
</template>
