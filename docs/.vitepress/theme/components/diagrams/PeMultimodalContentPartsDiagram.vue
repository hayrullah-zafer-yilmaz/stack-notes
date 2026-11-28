<template>
  <DiagramFrame caption="Çok modlu bir prompt, tek bir kullanıcı mesajının içinde sıralı içerik parçalarıdır. Her görüntünün önüne kısa bir ad koymak, soruda ve sonraki mesajlarda o görüntüyü adıyla anmanızı sağlar. Model parçaları verdiğiniz sırayla tek bir dizi olarak okur.">
    <svg viewBox="0 0 720 310" role="img" aria-labelledby="pef1-title pef1-desc">
      <title id="pef1-title">Bir kullanıcı mesajında metin ve görüntü parçaları</title>
      <desc id="pef1-desc">Kesik çizgili bir kutu tek kullanıcı mesajını gösterir. İçinde soldan sağa beş parça vardır: "Görüntü 1:" metni, birinci fiş görüntüsü, "Görüntü 2:" metni, ikinci fiş görüntüsü ve en sonda iki görüntüyü karşılaştırmayı isteyen soru. Aşağıdaki şeritte aynı parçalar modelin okuduğu tek dizide metin ve görsel token'lar olarak sıralanır.</desc>
      <defs>
        <marker id="pef1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="20" y="16" width="680" height="196" rx="8" />
      <text class="t-sm t-mono t-muted" x="360" y="38">role: "user", content: [ 5 parça ]</text>

      <rect class="n" x="30" y="60" width="100" height="112" rx="6" />
      <text class="t-xs t-mono t-muted" x="80" y="80">text</text>
      <text class="t-sm" x="80" y="116">Görüntü 1:</text>

      <rect class="n-info" x="142" y="60" width="110" height="112" rx="6" />
      <text class="t-xs t-mono t-on-info" x="197" y="80">image</text>
      <rect class="n-plain" x="162" y="94" width="70" height="44" rx="4" />
      <text class="t-xs t-on-info" x="197" y="156">fis_1.jpg</text>

      <rect class="n" x="264" y="60" width="100" height="112" rx="6" />
      <text class="t-xs t-mono t-muted" x="314" y="80">text</text>
      <text class="t-sm" x="314" y="116">Görüntü 2:</text>

      <rect class="n-info" x="376" y="60" width="110" height="112" rx="6" />
      <text class="t-xs t-mono t-on-info" x="431" y="80">image</text>
      <rect class="n-plain" x="396" y="94" width="70" height="44" rx="4" />
      <text class="t-xs t-on-info" x="431" y="156">fis_2.jpg</text>

      <rect class="n-accent" x="498" y="60" width="190" height="112" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="593" y="80">text</text>
      <text class="t-sm t-on-accent" x="593" y="108">Görüntü 1 ile 2'yi</text>
      <text class="t-sm t-on-accent" x="593" y="126">karşılaştır; farkları</text>
      <text class="t-sm t-on-accent" x="593" y="144">madde madde yaz.</text>

      <text class="t-xs t-muted" x="258" y="192">önce görüntüler, her biri adıyla</text>
      <text class="t-xs t-muted" x="593" y="192">soru en sonda</text>

      <path class="l" d="M360 212 V238" marker-end="url(#pef1-ah)" />

      <rect class="n" x="30" y="244" width="100" height="34" rx="4" />
      <text class="t-xs" x="80" y="261">metin</text>
      <rect class="n-info" x="142" y="244" width="110" height="34" rx="4" />
      <text class="t-xs t-on-info" x="197" y="261">görsel token'lar</text>
      <rect class="n" x="264" y="244" width="100" height="34" rx="4" />
      <text class="t-xs" x="314" y="261">metin</text>
      <rect class="n-info" x="376" y="244" width="110" height="34" rx="4" />
      <text class="t-xs t-on-info" x="431" y="261">görsel token'lar</text>
      <rect class="n-accent" x="498" y="244" width="190" height="34" rx="4" />
      <text class="t-xs t-on-accent" x="593" y="261">metin token'ları</text>

      <text class="t-xs t-muted" x="360" y="296">Model bütün parçaları bu sırayla, tek bir dizi olarak okur.</text>
    </svg>
  </DiagramFrame>
</template>
