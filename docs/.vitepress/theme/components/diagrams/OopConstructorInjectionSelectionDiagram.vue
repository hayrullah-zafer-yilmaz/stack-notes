<template>
  <DiagramFrame caption="DI kapsayıcısının yapıcı seçimi. Kapsayıcı, parametrelerinin hepsini kayıtlardan çözebildiği yapıcılar arasından en çok parametreli olanı seçer. Yalnızca depo kayıtlıyken iki parametreli yapıcı elenir ve tek parametreli olan seçilir; gönderici de kayıtlıyken en uzun yapıcı kazanır.">
    <svg viewBox="0 0 720 268" role="img" aria-labelledby="c510b-title c510b-desc">
      <title id="c510b-title">Kapsayıcı RaporServisi için hangi yapıcıyı seçer?</title>
      <desc id="c510b-desc">Üç satırlık bir tablo: RaporServisi'nin parametresiz, tek parametreli ve iki parametreli yapıcıları. İlk sütunda yalnızca depo kayıtlıyken, ikinci sütunda depo ve gönderici kayıtlıyken her yapıcının durumu yazılı. Yalnızca depo kayıtlıyken tek parametreli yapıcı seçiliyor ve iki parametreli yapıcı çözülemiyor. İkisi de kayıtlıyken iki parametreli yapıcı seçiliyor.</desc>

      <rect class="n-strong" x="20" y="20" width="270" height="36" rx="6" />
      <text class="t-xs t-b" x="155" y="38">RaporServisi yapıcıları</text>
      <rect class="n-strong" x="300" y="20" width="195" height="36" rx="6" />
      <text class="t-xs t-b" x="397" y="38">Kayıtlı: yalnızca depo</text>
      <rect class="n-strong" x="505" y="20" width="195" height="36" rx="6" />
      <text class="t-xs t-b" x="602" y="38">Kayıtlı: depo ve gönderici</text>

      <rect class="n" x="20" y="64" width="270" height="40" rx="6" />
      <text class="t-xs t-mono" x="155" y="84">RaporServisi()</text>
      <rect class="n" x="300" y="64" width="195" height="40" rx="6" />
      <text class="t-xs t-muted" x="397" y="84">çözülebilir, ama daha kısa</text>
      <rect class="n" x="505" y="64" width="195" height="40" rx="6" />
      <text class="t-xs t-muted" x="602" y="84">çözülebilir, ama daha kısa</text>

      <rect class="n" x="20" y="112" width="270" height="40" rx="6" />
      <text class="t-xs t-mono" x="155" y="132">RaporServisi(depo)</text>
      <rect class="n-accent" x="300" y="112" width="195" height="40" rx="6" />
      <text class="t-xs t-b t-on-accent" x="397" y="132">seçildi</text>
      <rect class="n" x="505" y="112" width="195" height="40" rx="6" />
      <text class="t-xs t-muted" x="602" y="132">çözülebilir, ama daha kısa</text>

      <rect class="n" x="20" y="160" width="270" height="40" rx="6" />
      <text class="t-xs t-mono" x="155" y="180">RaporServisi(depo, gonderici)</text>
      <rect class="n-danger" x="300" y="160" width="195" height="40" rx="6" />
      <text class="t-xs t-on-danger" x="397" y="180">gonderici çözülemez, elenir</text>
      <rect class="n-accent" x="505" y="160" width="195" height="40" rx="6" />
      <text class="t-xs t-b t-on-accent" x="602" y="180">seçildi</text>

      <text class="t-xs t-muted" x="360" y="226">Kural: parametreleri çözülebilen yapıcılar arasından en çok parametreli olan seçilir.</text>
      <text class="t-xs t-muted" x="360" y="248">Eşit uzunlukta iki aday kalırsa InvalidOperationException: "constructors are ambiguous"</text>
    </svg>
  </DiagramFrame>
</template>
