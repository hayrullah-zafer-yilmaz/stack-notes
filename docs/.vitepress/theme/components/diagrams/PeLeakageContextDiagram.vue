<template>
  <DiagramFrame caption="Model, bağlam penceresindeki her şeyi aynı biçimde okur ve cevabını bu metinden üretir. Sistem prompt'u, araç tanımları ya da getirilen bir belge, uygun bir soruyla cevaba taşınabilir. Bu yüzden bağlama koyduğunuz her şeyi bir gün kullanıcının görebileceğini varsayın; anahtarlar ve parolalar bağlamın dışında, uygulama kodunda kalmalıdır.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="peh4-title peh4-desc">
      <title id="peh4-title">Bağlamdaki her şey cevaba sızabilir</title>
      <desc id="peh4-desc">Solda bağlam penceresi kutusu: içinde sistem prompt'u, araç tanımları ve şemaları, getirilen belgeler ve kullanıcı mesajı. Bağlamdan modele, modelden cevaba bir ok gider. Cevap kutusu bağlamdan parça içerebileceğini söyler. Sağ altta, bağlama konmaması gerekenler listelenir: API anahtarı, parola, bağlantı dizesi.</desc>
      <defs>
        <marker id="peh4-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="20" y="20" width="330" height="250" rx="8" />
      <text class="t-sm t-b" x="185" y="40">Bağlam penceresi</text>

      <rect class="n" x="40" y="58" width="290" height="40" rx="6" />
      <text class="t-sm" x="185" y="78">Sistem prompt'u</text>
      <rect class="n" x="40" y="108" width="290" height="40" rx="6" />
      <text class="t-sm" x="185" y="128">Araç tanımları ve şemaları</text>
      <rect class="n" x="40" y="158" width="290" height="40" rx="6" />
      <text class="t-sm" x="185" y="178">Getirilen belgeler</text>
      <rect class="n" x="40" y="208" width="290" height="40" rx="6" />
      <text class="t-sm" x="185" y="228">Kullanıcı mesajı</text>

      <path class="l" d="M350 110 H378" marker-end="url(#peh4-ah)" />

      <rect class="n-accent" x="380" y="82" width="120" height="56" rx="6" />
      <text class="t-b t-on-accent" x="440" y="110">Model</text>

      <path class="l" d="M500 110 H528" marker-end="url(#peh4-ah)" />

      <rect class="n-warn" x="530" y="82" width="170" height="56" rx="6" />
      <text class="t-sm t-b t-on-warn" x="615" y="100">Cevap</text>
      <text class="t-xs t-on-warn" x="615" y="120">bağlamdan parça içerebilir</text>

      <rect class="n-danger" x="380" y="180" width="320" height="68" rx="6" />
      <text class="t-sm t-b t-on-danger" x="540" y="200">Bağlama koymayın</text>
      <text class="t-xs t-on-danger" x="540" y="220">API anahtarı, parola, bağlantı dizesi,</text>
      <text class="t-xs t-on-danger" x="540" y="236">yalnızca prompt'ta yazan yetki kuralı</text>
    </svg>
  </DiagramFrame>
</template>
