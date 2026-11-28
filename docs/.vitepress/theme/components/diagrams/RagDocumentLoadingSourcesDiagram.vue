<template>
  <DiagramFrame caption="Yükleyicinin işi. Dört tür kaynaktan gelen bayt ya da satırlar, aynı biçimde bir belge kaydına çevrilir. Yükleyici türü uzantıdan değil içerikten tespit eder, karakter kodlamasını çözer, boyut ve süre sınırlarını uygular, geçici hataları yeniden dener. Çıktı, kaynak kimliği, adres, tür, kodlama, değişiklik zamanı ve yetki bilgisini taşıyan bir kayıttır; yapı çıkarma işi ayrıştırmaya kalır.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="r03i-title r03i-desc">
      <title id="r03i-title">Kaynaklardan belge kaydına yükleme</title>
      <desc id="r03i-desc">Solda alt alta dört kaynak kutusu: dosyalar, web sayfaları, veritabanları ve API'ler. Her birinden ortadaki yükleyici kutusuna ok gelir. Yükleyici kutusunda tür tespiti, kodlama, sınırlar ve yeniden deneme yazar. Yükleyiciden sağdaki belge kaydı kutusuna ok gider; kayıtta kimlik, adres, tür ve kodlama, içerik, değişiklik zamanı ve yetki alanları listelenir. Kayıttan aşağıya ayrıştırma adımına ok iner.</desc>
      <defs>
        <marker id="r03i-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="10" y="14" width="170" height="50" rx="8" />
      <text class="t-sm t-b t-on-info" x="95" y="32">Dosyalar</text>
      <text class="t-xs t-on-info" x="95" y="50">klasör, paylaşım, bulut</text>
      <rect class="n-info" x="10" y="78" width="170" height="50" rx="8" />
      <text class="t-sm t-b t-on-info" x="95" y="96">Web sayfaları</text>
      <text class="t-xs t-on-info" x="95" y="114">robots.txt, hız sınırı</text>
      <rect class="n-info" x="10" y="142" width="170" height="50" rx="8" />
      <text class="t-sm t-b t-on-info" x="95" y="160">Veritabanları</text>
      <text class="t-xs t-on-info" x="95" y="178">satırdan metne</text>
      <rect class="n-info" x="10" y="206" width="170" height="50" rx="8" />
      <text class="t-sm t-b t-on-info" x="95" y="224">API'ler</text>
      <text class="t-xs t-on-info" x="95" y="242">sayfalama, 429</text>

      <path class="l" d="M180 39 L246 118" marker-end="url(#r03i-ah)" />
      <path class="l" d="M180 103 L246 126" marker-end="url(#r03i-ah)" />
      <path class="l" d="M180 167 L246 142" marker-end="url(#r03i-ah)" />
      <path class="l" d="M180 231 L246 150" marker-end="url(#r03i-ah)" />

      <rect class="n-accent" x="250" y="74" width="180" height="120" rx="10" />
      <text class="t-sm t-b t-on-accent" x="340" y="96">Yükleyici</text>
      <text class="t-xs t-on-accent" x="340" y="120">türü içerikten bul</text>
      <text class="t-xs t-on-accent" x="340" y="138">kodlamayı çöz</text>
      <text class="t-xs t-on-accent" x="340" y="156">boyut ve süre sınırı</text>
      <text class="t-xs t-on-accent" x="340" y="174">geçici hatada yeniden dene</text>

      <path class="l" d="M430 134 H466" marker-end="url(#r03i-ah)" />

      <rect class="n" x="470" y="40" width="240" height="160" rx="10" />
      <text class="t-sm t-b" x="590" y="60">Belge kaydı</text>
      <text class="t-xs t-mono t-start" x="486" y="86">kimlik   db:urun/101</text>
      <text class="t-xs t-mono t-start" x="486" y="104">adres    https://…</text>
      <text class="t-xs t-mono t-start" x="486" y="122">tur      pdf · utf-8</text>
      <text class="t-xs t-mono t-start" x="486" y="140">icerik   bayt ya da metin</text>
      <text class="t-xs t-mono t-start" x="486" y="158">degisti  2026-11-02</text>
      <text class="t-xs t-mono t-start" x="486" y="176">yetki    grup:destek</text>

      <path class="l" d="M590 200 V226" marker-end="url(#r03i-ah)" />
      <rect class="n-plain" x="510" y="230" width="160" height="36" rx="8" />
      <text class="t-sm" x="590" y="248">Ayrıştırma (17.23)</text>
    </svg>
  </DiagramFrame>
</template>
