<template>
  <DiagramFrame caption="Java 17'nin sealed sınıfı bir izin listesi verir. Odeme'den yalnızca Nakit, Kart ve Havale türeyebilir; her biri final, sealed ya da non-sealed olmak zorundadır. Listede olmayan Cek derleme hatası alır. Liste kapalı olduğu için derleyici, üç türü de ele alan bir switch'in bütün olasılıkları kapsadığını kanıtlayabilir ve default dalı istemez.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="c317b-title c317b-desc">
      <title id="c317b-title">Java'da izin listeli sealed sınıf</title>
      <desc id="c317b-desc">Üstte sealed Odeme kutusu ve permits Nakit, Kart, Havale listesi var. Altında final Nakit, final Kart ve final Havale kutuları bir çizgiyle Odeme'ye bağlanıyor. Sağda kesik çizgili Cek kutusundan Odeme'ye giden kırmızı kesik bir ok var ve listede olmadığı için hata aldığı yazıyor. En altta default dalı olmayan bir switch kutusu var.</desc>
      <defs>
        <marker id="c317b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c317b-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="360" y="20">Java 17: izin listeli sealed</text>

      <rect class="n-accent" x="220" y="40" width="240" height="52" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="340" y="58">sealed Odeme</text>
      <text class="t-xs t-mono t-on-accent" x="340" y="78">permits Nakit, Kart, Havale</text>

      <path class="l" d="M340 122 V96" marker-end="url(#c317b-ah)" />
      <path class="l" d="M125 122 H455" />
      <path class="l" d="M125 150 V122" />
      <path class="l" d="M290 150 V122" />
      <path class="l" d="M455 150 V122" />

      <rect class="n-tip" x="50" y="150" width="150" height="52" rx="6" />
      <text class="t-xs t-mono t-on-tip" x="125" y="168">final Nakit</text>
      <text class="t-xs t-on-tip" x="125" y="188">izinli</text>

      <rect class="n-tip" x="215" y="150" width="150" height="52" rx="6" />
      <text class="t-xs t-mono t-on-tip" x="290" y="168">final Kart</text>
      <text class="t-xs t-on-tip" x="290" y="188">izinli</text>

      <rect class="n-tip" x="380" y="150" width="150" height="52" rx="6" />
      <text class="t-xs t-mono t-on-tip" x="455" y="168">final Havale</text>
      <text class="t-xs t-on-tip" x="455" y="188">izinli</text>

      <rect class="n-ghost" x="550" y="150" width="150" height="52" rx="6" />
      <text class="t-xs t-mono t-muted" x="625" y="168">final Cek</text>
      <text class="t-xs t-danger" x="625" y="188">listede yok: hata</text>
      <path class="l-danger l-dash" d="M625 150 V66 H464" marker-end="url(#c317b-ahd)" />

      <rect class="n" x="130" y="230" width="460" height="56" rx="6" />
      <text class="t-xs t-mono" x="360" y="250">switch (odeme) { case Nakit, case Kart, case Havale }</text>
      <text class="t-xs" x="360" y="270">default gerekmez: liste kapalı, derleyici kapsamı kanıtlar</text>
    </svg>
  </DiagramFrame>
</template>
