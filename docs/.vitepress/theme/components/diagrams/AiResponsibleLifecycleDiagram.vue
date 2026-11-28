<template>
  <DiagramFrame caption="Sorumlu yapay zeka, ilkeleri yaşam döngüsünün her adımına somut bir uygulama olarak yerleştirir. Soldaki sütun adımları, sağdaki kutular o adımda yapılan işi ve sorulan soruyu gösterir. İzlemede bulunan sorunlar tasarıma geri döner.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="yzi5-title yzi5-desc">
      <title id="yzi5-title">Yaşam döngüsü boyunca sorumlu yapay zeka uygulamaları</title>
      <desc id="yzi5-desc">Beş adım yukarıdan aşağı: tasarım, veri, geliştirme, dağıtım, izleme. Her adımın sağında bir uygulama ve bir soru vardır. İzlemeden tasarıma kesikli bir geri dönüş oku çizilidir.</desc>
      <defs>
        <marker id="yzi5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzi5-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="50" y="16" width="150" height="48" rx="6" />
      <text class="t-b t-on-accent" x="125" y="40">Tasarım</text>
      <rect class="n" x="220" y="16" width="480" height="48" rx="6" />
      <text class="t-sm t-b t-start" x="234" y="32">Amaç ve etki değerlendirmesi</text>
      <text class="t-xs t-muted t-start" x="234" y="50">Bu sistem gerekli mi? Kimler etkilenir, ne ters gidebilir?</text>

      <rect class="n-accent" x="50" y="80" width="150" height="48" rx="6" />
      <text class="t-b t-on-accent" x="125" y="104">Veri</text>
      <rect class="n" x="220" y="80" width="480" height="48" rx="6" />
      <text class="t-sm t-b t-start" x="234" y="96">Veri kökeni, izin ve temsil</text>
      <text class="t-xs t-muted t-start" x="234" y="114">Veri nereden geldi? Bütün gruplar yeterince var mı? (veri kartı)</text>

      <rect class="n-accent" x="50" y="144" width="150" height="48" rx="6" />
      <text class="t-b t-on-accent" x="125" y="168">Geliştirme</text>
      <rect class="n" x="220" y="144" width="480" height="48" rx="6" />
      <text class="t-sm t-b t-start" x="234" y="160">Grup bazında ölçüm, kırmızı takım testi</text>
      <text class="t-xs t-muted t-start" x="234" y="178">Hata oranı gruplara göre değişiyor mu? Sistem nasıl kandırılabilir?</text>

      <rect class="n-accent" x="50" y="208" width="150" height="48" rx="6" />
      <text class="t-b t-on-accent" x="125" y="232">Dağıtım</text>
      <rect class="n" x="220" y="208" width="480" height="48" rx="6" />
      <text class="t-sm t-b t-start" x="234" y="224">Belgeleme, insan gözetimi, itiraz yolu</text>
      <text class="t-xs t-muted t-start" x="234" y="242">Model kartı hazır mı? Etkilenen kişi karara itiraz edebilir mi?</text>

      <rect class="n-accent" x="50" y="272" width="150" height="48" rx="6" />
      <text class="t-b t-on-accent" x="125" y="296">İzleme</text>
      <rect class="n" x="220" y="272" width="480" height="48" rx="6" />
      <text class="t-sm t-b t-start" x="234" y="288">Olay kaydı, performans takibi, geri çekme</text>
      <text class="t-xs t-muted t-start" x="234" y="306">Gerçek dünyada başarım düşüyor mu? Gerekirse sistem kapatılabilir mi?</text>

      <path class="l" d="M125 64 V76" marker-end="url(#yzi5-ah)" />
      <path class="l" d="M125 128 V140" marker-end="url(#yzi5-ah)" />
      <path class="l" d="M125 192 V204" marker-end="url(#yzi5-ah)" />
      <path class="l" d="M125 256 V268" marker-end="url(#yzi5-ah)" />
      <path class="l" d="M200 40 H216" />
      <path class="l" d="M200 104 H216" />
      <path class="l" d="M200 168 H216" />
      <path class="l" d="M200 232 H216" />
      <path class="l" d="M200 296 H216" />

      <path class="l-accent l-dash" d="M50 296 H24 V40 H46" marker-end="url(#yzi5-ah-accent)" />
    </svg>
  </DiagramFrame>
</template>
