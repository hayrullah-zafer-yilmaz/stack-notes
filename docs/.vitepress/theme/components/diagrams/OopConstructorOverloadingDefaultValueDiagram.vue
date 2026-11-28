<template>
  <DiagramFrame caption="İsteğe bağlı parametrenin varsayılan değeri çağıranın derlenmiş koduna yazılır. Uygulama 1. sürüme karşı derlendiğinde 30 sabitini kendi içine aldı; kütüphanenin 2. sürümü varsayılanı 60 yapsa da yeniden derlenmeyen uygulama 30 göndermeye devam eder. Varsayılan bir aşırı yüklemenin içinde dursaydı, kütüphaneyle birlikte değişirdi.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="c503c-title c503c-desc">
      <title id="c503c-title">Varsayılan değer çağırana gömülür</title>
      <desc id="c503c-desc">Solda Uygulama.dll kutusu: kaynak kodda new Baglanti("db.local"), derlenmiş kodda new Baglanti("db.local", 30) yazıyor. Sağda üstte kütüphanenin 1. sürümü (varsayılan 30), altta 2. sürümü (varsayılan 60). Uygulamadan 2. sürüme giden ok ve altındaki not, uygulamanın hala 30 gönderdiğini söylüyor. En altta, varsayılanı this(sunucu, 30) ile kütüphanede tutan aşırı yükleme gösteriliyor.</desc>
      <defs>
        <marker id="c503c-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-muted" x="180" y="16">Uygulama.dll (1. sürüme karşı derlendi)</text>
      <text class="t-sm t-b t-muted" x="540" y="16">çalışırken yüklenen kütüphane</text>

      <rect class="n-strong" x="20" y="34" width="320" height="118" rx="8" />
      <text class="t-xs t-muted t-start" x="36" y="54">kaynak kodda:</text>
      <text class="t-xs t-mono t-start" x="36" y="74">new Baglanti("db.local")</text>
      <text class="t-xs t-muted t-start" x="36" y="98">derlenmiş kodda:</text>
      <rect class="n-warn" x="30" y="110" width="300" height="30" rx="4" />
      <text class="t-xs t-mono t-on-warn t-start" x="42" y="125">new Baglanti("db.local", 30)</text>

      <rect class="n" x="380" y="34" width="320" height="52" rx="8" />
      <text class="t-xs t-b" x="540" y="52">Kutuphane.dll, 1. sürüm</text>
      <text class="t-xs t-mono" x="540" y="72">int zamanAsimiSaniye = 30</text>

      <rect class="n-info" x="380" y="100" width="320" height="52" rx="8" />
      <text class="t-xs t-b t-on-info" x="540" y="118">Kutuphane.dll, 2. sürüm</text>
      <text class="t-xs t-mono t-on-info" x="540" y="138">int zamanAsimiSaniye = 60</text>

      <path class="l-warn" d="M340 125 H376" marker-end="url(#c503c-ahw)" />
      <text class="t-xs t-warn" x="360" y="178">Yeniden derlenmeyen uygulama hala 30 gönderir: "Zaman aşımı: 30 sn"</text>

      <rect class="n-tip" x="20" y="198" width="680" height="76" rx="8" />
      <text class="t-sm t-b t-on-tip" x="360" y="218">Aşırı yüklemeyle varsayılan kütüphanenin içinde kalır</text>
      <text class="t-xs t-mono t-on-tip" x="360" y="240">public Baglanti(string sunucu) : this(sunucu, 30)</text>
      <text class="t-xs t-on-tip" x="360" y="260">Kütüphane güncellenince derlenmiş çağıranlar da yeni değeri alır.</text>
    </svg>
  </DiagramFrame>
</template>
