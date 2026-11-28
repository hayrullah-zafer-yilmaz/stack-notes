<template>
  <DiagramFrame caption="Bir prompt'un yaygın parçaları ve her birinin cevapladığı soru. Her istekte aynı kalan parçalar (rol, görev, kurallar, örnekler, çıktı biçimi) genellikle sistem ya da geliştirici mesajına, her istekte değişen parçalar (bağlam belgeleri ve girdi) kullanıcı mesajına gider. Her prompt'ta her parça bulunmak zorunda değildir; görev ve girdi ise hemen her zaman gerekir.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="pea5-title pea5-desc">
      <title id="pea5-title">Bir prompt'un parçaları</title>
      <desc id="pea5-desc">Üst üste yedi kutu: rol, görev, kurallar ve kısıtlar, örnekler, çıktı biçimi, bağlam ve girdi. İlk beşi sağdaki bir parantezle sistem mesajı, her istekte aynı olarak; son ikisi kullanıcı mesajı, her istekte değişir olarak işaretli.</desc>

      <rect class="n-info" x="20" y="20" width="440" height="34" rx="4" />
      <text class="t-sm t-b t-start t-on-info" x="36" y="37">Rol</text>
      <text class="t-xs t-end t-on-info" x="444" y="37">Kim gibi davranmalı? Kimin için çalışıyor?</text>

      <rect class="n-info" x="20" y="60" width="440" height="34" rx="4" />
      <text class="t-sm t-b t-start t-on-info" x="36" y="77">Görev</text>
      <text class="t-xs t-end t-on-info" x="444" y="77">Ne yapılacak? Tek cümle.</text>

      <rect class="n-info" x="20" y="100" width="440" height="34" rx="4" />
      <text class="t-sm t-b t-start t-on-info" x="36" y="117">Kurallar ve kısıtlar</text>
      <text class="t-xs t-end t-on-info" x="444" y="117">Hangi sınırlar? Eksik bilgide ne yapılmalı?</text>

      <rect class="n-info" x="20" y="140" width="440" height="34" rx="4" />
      <text class="t-sm t-b t-start t-on-info" x="36" y="157">Örnekler</text>
      <text class="t-xs t-end t-on-info" x="444" y="157">İyi bir cevap neye benzer?</text>

      <rect class="n-info" x="20" y="180" width="440" height="34" rx="4" />
      <text class="t-sm t-b t-start t-on-info" x="36" y="197">Çıktı biçimi</text>
      <text class="t-xs t-end t-on-info" x="444" y="197">Hangi biçimde, ne uzunlukta?</text>

      <rect class="n-accent" x="20" y="236" width="440" height="34" rx="4" />
      <text class="t-sm t-b t-start t-on-accent" x="36" y="253">Bağlam</text>
      <text class="t-xs t-end t-on-accent" x="444" y="253">Neye dayanarak? Belgeler, veriler.</text>

      <rect class="n-accent" x="20" y="276" width="440" height="34" rx="4" />
      <text class="t-sm t-b t-start t-on-accent" x="36" y="293">Girdi</text>
      <text class="t-xs t-end t-on-accent" x="444" y="293">Bu istekte işlenecek soru ya da metin</text>

      <path class="l" d="M476 22 H486 V212 H476" />
      <path class="l" d="M486 117 H500" />
      <text class="t-sm t-b t-start" x="508" y="108">Sistem / geliştirici mesajı</text>
      <text class="t-xs t-muted t-start" x="508" y="128">her istekte aynı, önde durur</text>

      <path class="l" d="M476 238 H486 V308 H476" />
      <path class="l" d="M486 273 H500" />
      <text class="t-sm t-b t-start" x="508" y="264">Kullanıcı mesajı</text>
      <text class="t-xs t-muted t-start" x="508" y="284">her istekte değişir, sonda durur</text>
    </svg>
  </DiagramFrame>
</template>
