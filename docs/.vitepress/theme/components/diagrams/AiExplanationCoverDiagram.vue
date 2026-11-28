<template>
  <DiagramFrame caption="Ev arızası örneği: her olası neden, yol açacağı belirtilere bağlanmıştır. Tek başına bütün gözlemleri açıklayan elektrik kesintisi, ışıkların sönük olmasını da öngörür. Işıklar yanıyorsa bu açıklama elenir ve en sade açıklama iki nedenin birlikte olmasıdır: modem arızası ve yazıcı kağıdının bitmesi.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="yzd9-title yzd9-desc">
      <title id="yzd9-title">Olası nedenler ve açıkladıkları belirtiler</title>
      <desc id="yzd9-desc">Solda dört neden, sağda dört belirti. Modem arızası internet yok ve TV donuyor belirtilerine, yazıcının kağıdının bitmesi yazıcı yazmıyor belirtisine, Wi-Fi şifresinin değişmesi internet yok belirtisine bağlıdır. Elektrik kesintisi kırmızı kesikli çizgilerle dört belirtinin hepsine bağlıdır; ama dördüncü belirti olan ışıkların sönmesi gözlenmemiştir, ışıklar yanmaktadır.</desc>

      <text class="t-b" x="135" y="20">Olası nedenler</text>
      <text class="t-b" x="585" y="20">Belirtiler</text>

      <path class="l-accent" d="M250 60 L470 60" />
      <path class="l-accent" d="M250 60 L470 116" />
      <path class="l-accent" d="M250 116 L470 172" />
      <path class="l l-thin" d="M250 228 L470 60" />
      <path class="l-danger l-dash" d="M250 172 L470 60" />
      <path class="l-danger l-dash" d="M250 172 L470 116" />
      <path class="l-danger l-dash" d="M250 172 L470 172" />
      <path class="l-danger l-dash" d="M250 172 L470 228" />

      <rect class="n-accent" x="20" y="40" width="230" height="40" rx="6" />
      <text class="t-sm t-on-accent" x="135" y="60">Modem arızalı</text>
      <rect class="n-accent" x="20" y="96" width="230" height="40" rx="6" />
      <text class="t-sm t-on-accent" x="135" y="116">Yazıcının kağıdı bitti</text>
      <rect class="n-danger" x="20" y="152" width="230" height="40" rx="6" />
      <text class="t-sm t-on-danger" x="135" y="172">Elektrik kesik</text>
      <rect class="n" x="20" y="208" width="230" height="40" rx="6" />
      <text class="t-sm" x="135" y="228">Wi-Fi şifresi değişti</text>

      <rect class="n-info" x="470" y="40" width="230" height="40" rx="6" />
      <text class="t-sm t-on-info" x="585" y="60">İnternet yok</text>
      <rect class="n-info" x="470" y="96" width="230" height="40" rx="6" />
      <text class="t-sm t-on-info" x="585" y="116">TV donuyor</text>
      <rect class="n-info" x="470" y="152" width="230" height="40" rx="6" />
      <text class="t-sm t-on-info" x="585" y="172">Yazıcı yazmıyor</text>
      <rect class="n-ghost" x="470" y="208" width="230" height="40" rx="6" />
      <text class="t-sm" x="585" y="221">Işıklar sönük</text>
      <text class="t-xs t-danger" x="585" y="238">gözlem: ışıklar yanıyor</text>

      <text class="t-xs t-muted" x="360" y="274">Işıklar yanıyorsa elektrik kesintisi elenir; en sade açıklama: modem + yazıcı kağıdı</text>
    </svg>
  </DiagramFrame>
</template>
