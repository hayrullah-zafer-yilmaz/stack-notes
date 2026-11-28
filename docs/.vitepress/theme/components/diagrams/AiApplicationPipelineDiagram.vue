<template>
  <DiagramFrame caption="Bir yapay zeka uygulamasının yaşam döngüsü. Problem tanımından dağıtıma kadar altı adım vardır. İzleme adımında görülen sorunlar sistemi yeniden veri toplama ve eğitme adımına geri götürür; uygulama bir kez yazılıp bırakılmaz.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="yzi2-title yzi2-desc">
      <title id="yzi2-title">Yapay zeka uygulamasının yaşam döngüsü</title>
      <desc id="yzi2-desc">Üst satırda soldan sağa problem tanımı, veri ve yöntem seçimi; alt satırda sağdan sola değerlendirme, dağıtım ve izleme kutuları. İzleme kutusundan veri kutusuna kesikli bir geri besleme oku döner.</desc>
      <defs>
        <marker id="yzi2-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzi2-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="20" y="30" width="200" height="70" rx="6" />
      <text class="t-b t-on-accent" x="120" y="54">1. Problem tanımı</text>
      <text class="t-sm t-on-accent" x="120" y="78">neyi, kim için çözüyoruz?</text>

      <rect class="n" x="260" y="30" width="200" height="70" rx="6" />
      <text class="t-b" x="360" y="54">2. Veri</text>
      <text class="t-sm t-muted" x="360" y="78">toplama ve temizleme</text>

      <rect class="n" x="500" y="30" width="200" height="70" rx="6" />
      <text class="t-b" x="600" y="54">3. Yöntem seçimi</text>
      <text class="t-sm t-muted" x="600" y="78">kural, arama, öğrenme</text>

      <rect class="n" x="500" y="180" width="200" height="70" rx="6" />
      <text class="t-b" x="600" y="204">4. Değerlendirme</text>
      <text class="t-sm t-muted" x="600" y="228">doğruluk, hata türleri</text>

      <rect class="n" x="260" y="180" width="200" height="70" rx="6" />
      <text class="t-b" x="360" y="204">5. Dağıtım</text>
      <text class="t-sm t-muted" x="360" y="228">gerçek kullanıcıya açma</text>

      <rect class="n-tip" x="20" y="180" width="200" height="70" rx="6" />
      <text class="t-b t-on-tip" x="120" y="204">6. İzleme</text>
      <text class="t-sm t-on-tip" x="120" y="228">kayma ve geri bildirim</text>

      <path class="l" d="M220 65 H256" marker-end="url(#yzi2-ah)" />
      <path class="l" d="M460 65 H496" marker-end="url(#yzi2-ah)" />
      <path class="l" d="M600 100 V176" marker-end="url(#yzi2-ah)" />
      <path class="l" d="M500 215 H464" marker-end="url(#yzi2-ah)" />
      <path class="l" d="M260 215 H224" marker-end="url(#yzi2-ah)" />

      <path class="l-accent l-dash" d="M170 180 V140 H360 V104" marker-end="url(#yzi2-ah-accent)" />
      <text class="t-xs t-accent" x="265" y="128">yeniden eğitme döngüsü</text>
    </svg>
  </DiagramFrame>
</template>
