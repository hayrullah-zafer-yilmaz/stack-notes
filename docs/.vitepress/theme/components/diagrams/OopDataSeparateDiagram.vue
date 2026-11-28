<template>
  <DiagramFrame caption="Prosedürel programda veri ile o veriyi kullanan fonksiyonlar ayrı yaşar. Öğrencinin adı ve puanı iki ayrı dizide durur ve bunları birlikte tutan bir yapı yoktur. OgrenciSil yalnızca isimler dizisini kaydırınca Zeynep, Mehmet'in puanıyla eşleşir. Hiçbir kural bu tutarsızlığı engellemez; nesne yönelimli programlama tam bu boşluğu kapatmak için veriyi ve davranışı birleştirir.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="opa6-title opa6-desc">
      <title id="opa6-title">Veri ve fonksiyonların ayrılığı</title>
      <desc id="opa6-desc">Solda iki dizi var. isimler dizisinde Ayşe, Zeynep, Can ve bir çizgi; puanlar dizisinde 92, 67, 78 ve 45. Bir numaralı sütun kırmızıyla işaretli: Zeynep artık 67 puanla eşleşiyor, oysa 67 Mehmet'in puanıydı. Sağda beş fonksiyon kutusu var: RaporuYazdir, Ortalama, HarfNotu, GecenSayisi ve OgrenciSil. Hepsinden dizilere oklar gider; OgrenciSil yalnızca isimler dizisine dokunur. Altta veri ile fonksiyonların ayrı yaşadığı ve kuralları koruyan tek bir yer olmadığı yazılı.</desc>
      <defs>
        <marker id="opa6-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="opa6-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="230" y="20">Veri: iki ayrı dizi</text>

      <text class="t-xs t-muted" x="140" y="44">0</text>
      <text class="t-xs t-muted" x="212" y="44">1</text>
      <text class="t-xs t-muted" x="284" y="44">2</text>
      <text class="t-xs t-muted" x="356" y="44">3</text>

      <text class="t-xs t-mono t-end" x="96" y="74">isimler</text>
      <rect class="n-plain" x="104" y="56" width="72" height="36" />
      <text class="t-xs" x="140" y="74">Ayşe</text>
      <rect class="n-danger" x="176" y="56" width="72" height="36" />
      <text class="t-xs t-on-danger" x="212" y="74">Zeynep</text>
      <rect class="n-plain" x="248" y="56" width="72" height="36" />
      <text class="t-xs" x="284" y="74">Can</text>
      <rect class="n-plain" x="320" y="56" width="72" height="36" />
      <text class="t-xs" x="356" y="74">-</text>

      <text class="t-xs t-mono t-end" x="96" y="118">puanlar</text>
      <rect class="n-plain" x="104" y="100" width="72" height="36" />
      <text class="t-xs" x="140" y="118">92</text>
      <rect class="n-danger" x="176" y="100" width="72" height="36" />
      <text class="t-xs t-on-danger" x="212" y="118">67</text>
      <rect class="n-plain" x="248" y="100" width="72" height="36" />
      <text class="t-xs" x="284" y="118">78</text>
      <rect class="n-plain" x="320" y="100" width="72" height="36" />
      <text class="t-xs" x="356" y="118">45</text>

      <text class="t-xs t-danger" x="230" y="164">OgrenciSil yalnızca isimler dizisini kaydırdı:</text>
      <text class="t-xs t-danger" x="230" y="182">Zeynep artık Mehmet'in puanını (67) taşıyor</text>

      <text class="t-sm t-b" x="590" y="20">Fonksiyonlar</text>
      <rect class="n" x="470" y="36" width="240" height="32" rx="4" />
      <text class="t-xs t-mono" x="590" y="52">RaporuYazdir(isimler, puanlar)</text>
      <rect class="n" x="470" y="76" width="240" height="32" rx="4" />
      <text class="t-xs t-mono" x="590" y="92">Ortalama(puanlar)</text>
      <rect class="n" x="470" y="116" width="240" height="32" rx="4" />
      <text class="t-xs t-mono" x="590" y="132">HarfNotu(puan)</text>
      <rect class="n" x="470" y="156" width="240" height="32" rx="4" />
      <text class="t-xs t-mono" x="590" y="172">GecenSayisi(puanlar, esik)</text>
      <rect class="n-warn" x="470" y="196" width="240" height="32" rx="4" />
      <text class="t-xs t-mono t-on-warn" x="590" y="212">OgrenciSil(isimler, sira)</text>

      <path class="l l-thin" d="M470 52 L398 104" marker-end="url(#opa6-ah)" />
      <path class="l l-thin" d="M470 92 L398 110" marker-end="url(#opa6-ah)" />
      <path class="l l-thin" d="M470 132 L398 122" marker-end="url(#opa6-ah)" />
      <path class="l l-thin" d="M470 172 L398 132" marker-end="url(#opa6-ah)" />
      <path class="l-warn" d="M470 212 H436 V74 H398" marker-end="url(#opa6-ahw)" />

      <rect class="n-ghost" x="20" y="256" width="680" height="56" rx="6" />
      <text class="t-sm" x="360" y="274">Veri ile onu kullanan fonksiyonlar ayrı yaşar; kuralları koruyan tek bir yer yoktur.</text>
      <text class="t-xs t-muted" x="360" y="296">Nesne yönelimli programlama veriyi ve davranışı aynı yapıda birleştirerek bu boşluğu kapatır.</text>
    </svg>
  </DiagramFrame>
</template>
