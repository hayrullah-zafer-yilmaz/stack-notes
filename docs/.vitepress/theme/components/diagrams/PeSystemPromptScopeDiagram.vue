<template>
  <DiagramFrame caption="Sistem mesajı konuşmanın bütününe uygulanır, ama model onu hatırlamaz: uygulama her turda sistem mesajını geçmişle birlikte yeniden gönderir. Bu yüzden sistem mesajı her istekte token harcar ve geçmiş kırpılırken asla atılmamalıdır.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="pea7-title pea7-desc">
      <title id="pea7-title">Sistem mesajının kapsamı</title>
      <desc id="pea7-desc">Üç istek yan yana. Her isteğin en üstünde aynı sistem mesajı kutusu var. Altında giderek uzayan konuşma geçmişi: birinci istekte bir kullanıcı mesajı, ikincide kullanıcı, asistan ve kullanıcı, üçüncüde beş mesaj.</desc>

      <text class="t-sm t-b" x="125" y="22">1. istek</text>
      <text class="t-sm t-b" x="360" y="22">2. istek</text>
      <text class="t-sm t-b" x="595" y="22">3. istek</text>

      <rect class="n-info" x="20" y="36" width="210" height="40" rx="4" />
      <text class="t-xs t-b t-on-info" x="125" y="56">sistem: kurallar (aynı)</text>
      <rect class="n-info" x="255" y="36" width="210" height="40" rx="4" />
      <text class="t-xs t-b t-on-info" x="360" y="56">sistem: kurallar (aynı)</text>
      <rect class="n-info" x="490" y="36" width="210" height="40" rx="4" />
      <text class="t-xs t-b t-on-info" x="595" y="56">sistem: kurallar (aynı)</text>

      <rect class="n-accent" x="20" y="84" width="210" height="28" rx="4" />
      <text class="t-xs t-on-accent" x="125" y="98">user: 1. soru</text>

      <rect class="n" x="255" y="84" width="210" height="28" rx="4" />
      <text class="t-xs" x="360" y="98">user: 1. soru</text>
      <rect class="n" x="255" y="118" width="210" height="28" rx="4" />
      <text class="t-xs" x="360" y="132">assistant: 1. cevap</text>
      <rect class="n-accent" x="255" y="152" width="210" height="28" rx="4" />
      <text class="t-xs t-on-accent" x="360" y="166">user: 2. soru</text>

      <rect class="n" x="490" y="84" width="210" height="28" rx="4" />
      <text class="t-xs" x="595" y="98">user: 1. soru</text>
      <rect class="n" x="490" y="118" width="210" height="28" rx="4" />
      <text class="t-xs" x="595" y="132">assistant: 1. cevap</text>
      <rect class="n" x="490" y="152" width="210" height="28" rx="4" />
      <text class="t-xs" x="595" y="166">user: 2. soru</text>
      <rect class="n" x="490" y="186" width="210" height="28" rx="4" />
      <text class="t-xs" x="595" y="200">assistant: 2. cevap</text>
      <rect class="n-accent" x="490" y="220" width="210" height="28" rx="4" />
      <text class="t-xs t-on-accent" x="595" y="234">user: 3. soru</text>

      <text class="t-xs t-muted t-start" x="20" y="200">En üstteki kutu: her istekte</text>
      <text class="t-xs t-muted t-start" x="20" y="216">yeniden gönderilen sistem mesajı.</text>
      <text class="t-xs t-muted t-start" x="20" y="240">Vurgulu alt kutu: yeni mesaj.</text>
    </svg>
  </DiagramFrame>
</template>
