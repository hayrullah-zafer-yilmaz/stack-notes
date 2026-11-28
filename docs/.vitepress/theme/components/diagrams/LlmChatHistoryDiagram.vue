<template>
  <DiagramFrame caption="Model bir konuşmayı hatırlamaz. Uygulama her turda bütün geçmişi baştan gönderir, bu yüzden istek her turda büyür. Geçmiş bağlam sınırını aşınca en eski turlar atılır; sistem mesajı genellikle korunur. Atılan turdaki bilgiyi (burada malzeme listesini) model artık göremez.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="lma9-title lma9-desc">
      <title id="lma9-title">Çok turlu sohbette her turda gönderilen geçmiş</title>
      <desc id="lma9-desc">Dört satır, her biri bir tur. Satırlar soldan sağa sistem, kullanıcı ve asistan mesajlarından oluşur ve her turda uzar. Üçüncü ve dördüncü turda en eski mesajlar kesikli çerçeveyle gösterilir: bağlama sığmadıkları için gönderilmezler.</desc>

      <text class="t-sm t-b t-start" x="20" y="44">Tur 1</text>
      <rect class="n-accent" x="80" y="30" width="68" height="28" rx="4" />
      <text class="t-xs t-on-accent" x="114" y="44">sistem</text>
      <rect class="n-info" x="154" y="30" width="68" height="28" rx="4" />
      <text class="t-xs t-on-info" x="188" y="44">K1</text>

      <text class="t-sm t-b t-start" x="20" y="84">Tur 2</text>
      <rect class="n-accent" x="80" y="70" width="68" height="28" rx="4" />
      <text class="t-xs t-on-accent" x="114" y="84">sistem</text>
      <rect class="n-info" x="154" y="70" width="68" height="28" rx="4" />
      <text class="t-xs t-on-info" x="188" y="84">K1</text>
      <rect class="n" x="228" y="70" width="68" height="28" rx="4" />
      <text class="t-xs" x="262" y="84">A1</text>
      <rect class="n-info" x="302" y="70" width="68" height="28" rx="4" />
      <text class="t-xs t-on-info" x="336" y="84">K2</text>

      <text class="t-sm t-b t-start" x="20" y="124">Tur 3</text>
      <rect class="n-accent" x="80" y="110" width="68" height="28" rx="4" />
      <text class="t-xs t-on-accent" x="114" y="124">sistem</text>
      <rect class="n-ghost" x="154" y="110" width="68" height="28" rx="4" />
      <text class="t-xs t-muted" x="188" y="124">K1</text>
      <rect class="n-ghost" x="228" y="110" width="68" height="28" rx="4" />
      <text class="t-xs t-muted" x="262" y="124">A1</text>
      <rect class="n-info" x="302" y="110" width="68" height="28" rx="4" />
      <text class="t-xs t-on-info" x="336" y="124">K2</text>
      <rect class="n" x="376" y="110" width="68" height="28" rx="4" />
      <text class="t-xs" x="410" y="124">A2</text>
      <rect class="n-info" x="450" y="110" width="68" height="28" rx="4" />
      <text class="t-xs t-on-info" x="484" y="124">K3</text>

      <text class="t-sm t-b t-start" x="20" y="164">Tur 4</text>
      <rect class="n-accent" x="80" y="150" width="68" height="28" rx="4" />
      <text class="t-xs t-on-accent" x="114" y="164">sistem</text>
      <rect class="n-ghost" x="154" y="150" width="68" height="28" rx="4" />
      <text class="t-xs t-muted" x="188" y="164">K1</text>
      <rect class="n-ghost" x="228" y="150" width="68" height="28" rx="4" />
      <text class="t-xs t-muted" x="262" y="164">A1</text>
      <rect class="n-ghost" x="302" y="150" width="68" height="28" rx="4" />
      <text class="t-xs t-muted" x="336" y="164">K2</text>
      <rect class="n-ghost" x="376" y="150" width="68" height="28" rx="4" />
      <text class="t-xs t-muted" x="410" y="164">A2</text>
      <rect class="n-info" x="450" y="150" width="68" height="28" rx="4" />
      <text class="t-xs t-on-info" x="484" y="164">K3</text>
      <rect class="n" x="524" y="150" width="68" height="28" rx="4" />
      <text class="t-xs" x="558" y="164">A3</text>
      <rect class="n-info" x="598" y="150" width="68" height="28" rx="4" />
      <text class="t-xs t-on-info" x="632" y="164">K4</text>

      <rect class="n-accent" x="80" y="206" width="20" height="14" rx="3" />
      <text class="t-xs t-start" x="106" y="213">sistem</text>
      <rect class="n-info" x="170" y="206" width="20" height="14" rx="3" />
      <text class="t-xs t-start" x="196" y="213">kullanıcı (K)</text>
      <rect class="n" x="300" y="206" width="20" height="14" rx="3" />
      <text class="t-xs t-start" x="326" y="213">asistan (A)</text>
      <rect class="n-ghost" x="420" y="206" width="20" height="14" rx="3" />
      <text class="t-xs t-start" x="446" y="213">bağlama sığmadı, gönderilmedi</text>
    </svg>
  </DiagramFrame>
</template>
