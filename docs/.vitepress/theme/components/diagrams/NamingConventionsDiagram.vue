<template>
  <DiagramFrame caption="Aynı “kullanıcı adı” kavramı beş farklı harf düzeniyle. İlk dördü geçerli tanımlayıcıdır; JavaScript topluluğu değişken ve fonksiyonlarda camelCase, sınıflarda PascalCase, değişmeyen yapılandırma sabitlerinde UPPER_SNAKE_CASE kullanır. kebab-case ise motor tarafından iki ad ve bir çıkarma işlemi olarak okunur.">
    <svg viewBox="0 0 720 312" role="img" aria-labelledby="b2-title b2-desc">
      <title id="b2-title">Adlandırma gelenekleri</title>
      <desc id="b2-desc">Beş satırlık tablo. Her satırda gelenek adı, aynı adın o gelenekteki yazılışı, kullanıldığı yer ve geçerlilik durumu yer alır: camelCase kullaniciAdi, PascalCase KullaniciAdi, UPPER_SNAKE_CASE KULLANICI_ADI geçerli ve yaygındır; snake_case kullanici_adi geçerli ama JavaScript'te seyrektir; kebab-case kullanici-adi geçersizdir çünkü kullanici eksi adi olarak okunur.</desc>

      <text class="t-xs t-muted t-start" x="20" y="20">Gelenek</text>
      <text class="t-xs t-muted t-start" x="200" y="20">Yazılış</text>
      <text class="t-xs t-muted t-start" x="400" y="20">Nerede kullanılır?</text>
      <text class="t-xs t-muted" x="682" y="20">Durum</text>

      <rect class="n" x="20" y="36" width="170" height="44" rx="6" />
      <text class="t-sm t-b" x="105" y="58">camelCase</text>
      <rect class="n-plain" x="200" y="36" width="180" height="44" rx="6" />
      <text class="t-mono" x="290" y="58">kullaniciAdi</text>
      <text class="t-sm t-start" x="400" y="51">Değişken, fonksiyon, metod, özellik</text>
      <text class="t-xs t-muted t-start" x="400" y="67">JavaScript'in varsayılan geleneği</text>
      <rect class="n-tip" x="660" y="44" width="44" height="28" rx="6" />
      <text class="t-b t-on-tip" x="682" y="58">✓</text>

      <rect class="n" x="20" y="88" width="170" height="44" rx="6" />
      <text class="t-sm t-b" x="105" y="110">PascalCase</text>
      <rect class="n-plain" x="200" y="88" width="180" height="44" rx="6" />
      <text class="t-mono" x="290" y="110">KullaniciAdi</text>
      <text class="t-sm t-start" x="400" y="103">Sınıf, constructor fonksiyonu, bileşen</text>
      <text class="t-xs t-muted t-start" x="400" y="119">ör. Date, Promise, React bileşenleri</text>
      <rect class="n-tip" x="660" y="96" width="44" height="28" rx="6" />
      <text class="t-b t-on-tip" x="682" y="110">✓</text>

      <rect class="n" x="20" y="140" width="170" height="44" rx="6" />
      <text class="t-sm t-b" x="105" y="162">UPPER_SNAKE_CASE</text>
      <rect class="n-plain" x="200" y="140" width="180" height="44" rx="6" />
      <text class="t-mono" x="290" y="162">KULLANICI_ADI</text>
      <text class="t-sm t-start" x="400" y="155">Değişmeyen yapılandırma sabitleri</text>
      <text class="t-xs t-muted t-start" x="400" y="171">ör. MAX_SAFE_INTEGER, MAKS_DENEME</text>
      <rect class="n-tip" x="660" y="148" width="44" height="28" rx="6" />
      <text class="t-b t-on-tip" x="682" y="162">✓</text>

      <rect class="n" x="20" y="192" width="170" height="44" rx="6" />
      <text class="t-sm t-b" x="105" y="214">snake_case</text>
      <rect class="n-plain" x="200" y="192" width="180" height="44" rx="6" />
      <text class="t-mono" x="290" y="214">kullanici_adi</text>
      <text class="t-sm t-start" x="400" y="207">Geçerli ama JavaScript'te seyrek</text>
      <text class="t-xs t-muted t-start" x="400" y="223">JSON alanlarında, veritabanı sütunlarında</text>
      <rect class="n-warn" x="660" y="200" width="44" height="28" rx="6" />
      <text class="t-b t-on-warn" x="682" y="214">~</text>

      <rect class="n-danger" x="20" y="244" width="170" height="44" rx="6" />
      <text class="t-sm t-b t-on-danger" x="105" y="266">kebab-case</text>
      <rect class="n-plain" x="200" y="244" width="180" height="44" rx="6" />
      <text class="t-mono" x="290" y="266">kullanici-adi</text>
      <text class="t-sm t-start t-danger" x="400" y="259">Geçersiz: kullanici − adi (çıkarma)</text>
      <text class="t-xs t-muted t-start" x="400" y="275">yalnızca dosya, CSS ve HTML adlarında</text>
      <rect class="n-danger" x="660" y="252" width="44" height="28" rx="6" />
      <text class="t-b t-on-danger" x="682" y="266">✗</text>
    </svg>
  </DiagramFrame>
</template>
