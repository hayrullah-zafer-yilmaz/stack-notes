<template>
  <DiagramFrame caption="Aynı yazım hatası, iki farklı nesnede. Mühürsüz nesnede kullanici.adress ataması adress adında yeni bir özellik oluşturur ve adres değişmeden kalır; hata çıkmaz. Object.seal ile mühürlenmiş nesnede aynı atama, katı modda TypeError fırlatır; gevşek modda ise sessizce yok sayılır ve nesne değişmez.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="c412b-title c412b-desc">
      <title id="c412b-title">Yazım hatası: yeni özellik ya da TypeError</title>
      <desc id="c412b-desc">Üst satırda kod kutusundan nesne kutusuna giden ok var; nesnenin altına turuncu renkte yeni adress özelliği eklenmiş. Alt satırda aynı kod kutusundan kırmızı bir hata kutusuna ok gidiyor; kutuda Cannot add property adress mesajı yazıyor.</desc>
      <defs>
        <marker id="c412b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c412b-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="28">Mühürsüz nesne</text>
      <rect class="n" x="20" y="44" width="250" height="44" rx="6" />
      <text class="t-xs t-mono" x="145" y="70">kullanici.adress = 'Ankara'</text>
      <path class="l" d="M270 66 H326" marker-end="url(#c412b-ah)" />

      <rect class="n-strong" x="330" y="20" width="370" height="104" rx="8" />
      <text class="t-xs t-mono t-start" x="350" y="44">ad: 'Ayşe'</text>
      <text class="t-xs t-mono t-start" x="350" y="66">adres: 'İzmir'</text>
      <rect class="n-warn" x="342" y="78" width="346" height="32" rx="6" />
      <text class="t-xs t-mono t-on-warn t-start" x="350" y="98">adress: 'Ankara'</text>
      <text class="t-xs t-on-warn t-end" x="680" y="98">yeni özellik, hata yok</text>

      <text class="t-sm t-b t-start" x="20" y="164">Object.seal ile</text>
      <rect class="n" x="20" y="180" width="250" height="44" rx="6" />
      <text class="t-xs t-mono" x="145" y="206">kullanici.adress = 'Ankara'</text>
      <path class="l-danger" d="M270 202 H326" marker-end="url(#c412b-ahd)" />

      <rect class="n-danger" x="330" y="166" width="370" height="64" rx="8" />
      <text class="t-xs t-b t-on-danger" x="515" y="190">TypeError (katı mod)</text>
      <text class="t-xs t-on-danger" x="515" y="212">Cannot add property adress, object is not extensible</text>
      <text class="t-xs t-muted" x="515" y="256">gevşek modda: sessizce yok sayılır, nesne değişmez</text>
    </svg>
  </DiagramFrame>
</template>
