<template>
  <DiagramFrame caption="Her satır bir token, her kare parametrelerin bir bölümü. Yoğun modelde (solda) her token bütün kareleri kullanır. Seyrek bir MoE katmanında (sağda) yönlendirici her token için 8 uzmandan 2'sini seçer, bu yüzden aynı dört token için çalışan kare sayısı 32 yerine 8'dir. Hangi token'ın hangi uzmana gittiği örnek amaçlıdır.">
    <svg viewBox="0 0 720 230" role="img" aria-labelledby="lml6-title lml6-desc">
      <title id="lml6-title">Yoğun ve seyrek etkinleşme: hangi token hangi parametreleri kullanır?</title>
      <desc id="lml6-desc">İki ızgara. Satırlar Kedi, bugün, süt ve içti token'larıdır, sütunlar sekiz parametre bloğudur. Soldaki yoğun ızgarada 32 karenin hepsi doludur. Sağdaki seyrek ızgarada her satırda yalnızca iki kare doludur: Kedi için U2 ve U5, bugün için U2 ve U7, süt için U4 ve U5, içti için U1 ve U8. Toplam 8 kare çalışır.</desc>

      <text class="t-b" x="208" y="22">Yoğun: her token her parçayı kullanır</text>
      <text class="t-xs t-muted" x="208" y="44">FFN'in 8 eşit parçası</text>
      <text class="t-b" x="558" y="22">Seyrek: her token 2 uzmanı kullanır</text>
      <text class="t-xs t-muted" x="453" y="46">U1</text>
      <text class="t-xs t-muted" x="483" y="46">U2</text>
      <text class="t-xs t-muted" x="513" y="46">U3</text>
      <text class="t-xs t-muted" x="543" y="46">U4</text>
      <text class="t-xs t-muted" x="573" y="46">U5</text>
      <text class="t-xs t-muted" x="603" y="46">U6</text>
      <text class="t-xs t-muted" x="633" y="46">U7</text>
      <text class="t-xs t-muted" x="663" y="46">U8</text>

      <text class="t-sm t-end" x="78" y="73">Kedi</text>
      <rect class="n-accent" x="90" y="60" width="26" height="26" rx="4" />
      <rect class="n-accent" x="120" y="60" width="26" height="26" rx="4" />
      <rect class="n-accent" x="150" y="60" width="26" height="26" rx="4" />
      <rect class="n-accent" x="180" y="60" width="26" height="26" rx="4" />
      <rect class="n-accent" x="210" y="60" width="26" height="26" rx="4" />
      <rect class="n-accent" x="240" y="60" width="26" height="26" rx="4" />
      <rect class="n-accent" x="270" y="60" width="26" height="26" rx="4" />
      <rect class="n-accent" x="300" y="60" width="26" height="26" rx="4" />
      <text class="t-sm t-end" x="78" y="107">bugün</text>
      <rect class="n-accent" x="90" y="94" width="26" height="26" rx="4" />
      <rect class="n-accent" x="120" y="94" width="26" height="26" rx="4" />
      <rect class="n-accent" x="150" y="94" width="26" height="26" rx="4" />
      <rect class="n-accent" x="180" y="94" width="26" height="26" rx="4" />
      <rect class="n-accent" x="210" y="94" width="26" height="26" rx="4" />
      <rect class="n-accent" x="240" y="94" width="26" height="26" rx="4" />
      <rect class="n-accent" x="270" y="94" width="26" height="26" rx="4" />
      <rect class="n-accent" x="300" y="94" width="26" height="26" rx="4" />
      <text class="t-sm t-end" x="78" y="141">süt</text>
      <rect class="n-accent" x="90" y="128" width="26" height="26" rx="4" />
      <rect class="n-accent" x="120" y="128" width="26" height="26" rx="4" />
      <rect class="n-accent" x="150" y="128" width="26" height="26" rx="4" />
      <rect class="n-accent" x="180" y="128" width="26" height="26" rx="4" />
      <rect class="n-accent" x="210" y="128" width="26" height="26" rx="4" />
      <rect class="n-accent" x="240" y="128" width="26" height="26" rx="4" />
      <rect class="n-accent" x="270" y="128" width="26" height="26" rx="4" />
      <rect class="n-accent" x="300" y="128" width="26" height="26" rx="4" />
      <text class="t-sm t-end" x="78" y="175">içti</text>
      <rect class="n-accent" x="90" y="162" width="26" height="26" rx="4" />
      <rect class="n-accent" x="120" y="162" width="26" height="26" rx="4" />
      <rect class="n-accent" x="150" y="162" width="26" height="26" rx="4" />
      <rect class="n-accent" x="180" y="162" width="26" height="26" rx="4" />
      <rect class="n-accent" x="210" y="162" width="26" height="26" rx="4" />
      <rect class="n-accent" x="240" y="162" width="26" height="26" rx="4" />
      <rect class="n-accent" x="270" y="162" width="26" height="26" rx="4" />
      <rect class="n-accent" x="300" y="162" width="26" height="26" rx="4" />

      <text class="t-sm t-end" x="428" y="73">Kedi</text>
      <rect class="n-ghost" x="440" y="60" width="26" height="26" rx="4" />
      <rect class="n-accent" x="470" y="60" width="26" height="26" rx="4" />
      <rect class="n-ghost" x="500" y="60" width="26" height="26" rx="4" />
      <rect class="n-ghost" x="530" y="60" width="26" height="26" rx="4" />
      <rect class="n-accent" x="560" y="60" width="26" height="26" rx="4" />
      <rect class="n-ghost" x="590" y="60" width="26" height="26" rx="4" />
      <rect class="n-ghost" x="620" y="60" width="26" height="26" rx="4" />
      <rect class="n-ghost" x="650" y="60" width="26" height="26" rx="4" />
      <text class="t-sm t-end" x="428" y="107">bugün</text>
      <rect class="n-ghost" x="440" y="94" width="26" height="26" rx="4" />
      <rect class="n-accent" x="470" y="94" width="26" height="26" rx="4" />
      <rect class="n-ghost" x="500" y="94" width="26" height="26" rx="4" />
      <rect class="n-ghost" x="530" y="94" width="26" height="26" rx="4" />
      <rect class="n-ghost" x="560" y="94" width="26" height="26" rx="4" />
      <rect class="n-ghost" x="590" y="94" width="26" height="26" rx="4" />
      <rect class="n-accent" x="620" y="94" width="26" height="26" rx="4" />
      <rect class="n-ghost" x="650" y="94" width="26" height="26" rx="4" />
      <text class="t-sm t-end" x="428" y="141">süt</text>
      <rect class="n-ghost" x="440" y="128" width="26" height="26" rx="4" />
      <rect class="n-ghost" x="470" y="128" width="26" height="26" rx="4" />
      <rect class="n-ghost" x="500" y="128" width="26" height="26" rx="4" />
      <rect class="n-accent" x="530" y="128" width="26" height="26" rx="4" />
      <rect class="n-accent" x="560" y="128" width="26" height="26" rx="4" />
      <rect class="n-ghost" x="590" y="128" width="26" height="26" rx="4" />
      <rect class="n-ghost" x="620" y="128" width="26" height="26" rx="4" />
      <rect class="n-ghost" x="650" y="128" width="26" height="26" rx="4" />
      <text class="t-sm t-end" x="428" y="175">içti</text>
      <rect class="n-accent" x="440" y="162" width="26" height="26" rx="4" />
      <rect class="n-ghost" x="470" y="162" width="26" height="26" rx="4" />
      <rect class="n-ghost" x="500" y="162" width="26" height="26" rx="4" />
      <rect class="n-ghost" x="530" y="162" width="26" height="26" rx="4" />
      <rect class="n-ghost" x="560" y="162" width="26" height="26" rx="4" />
      <rect class="n-ghost" x="590" y="162" width="26" height="26" rx="4" />
      <rect class="n-ghost" x="620" y="162" width="26" height="26" rx="4" />
      <rect class="n-accent" x="650" y="162" width="26" height="26" rx="4" />

      <text class="t-xs t-muted" x="208" y="212">4 token × 8 parça = 32 hücre çalışır</text>
      <text class="t-xs t-muted" x="558" y="212">4 token × 2 uzman = 8 hücre çalışır</text>
    </svg>
  </DiagramFrame>
</template>
