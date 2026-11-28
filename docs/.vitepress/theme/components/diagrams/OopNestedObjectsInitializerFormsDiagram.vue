<template>
  <DiagramFrame caption="İç içe nesne başlatıcının iki biçimi. Solda new ile yazılan biçim yeni bir Adres nesnesi kurar ve onu özelliğin set erişimcisiyle atar; yapıcının kurduğu eski Adres nesnesi bırakılır ve Ulke değeri kaybolur. Sağda new olmadan yazılan biçim özelliği yalnızca okur ve var olan Adres nesnesinin Sehir özelliğini ayarlar; Ulke değeri korunur. Özellik null ise bu biçim NullReferenceException fırlatır.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="c413b-title c413b-desc">
      <title id="c413b-title">new ile ve new olmadan iç içe nesne başlatıcı</title>
      <desc id="c413b-desc">Sol panelde Musteri nesnesinin Adres özelliği yeni bir Adres nesnesini gösteriyor; yapıcının kurduğu eski Adres nesnesine giden bağ kesik çizgiyle gösterilmiş. Sağ panelde Musteri nesnesinin Adres özelliği aynı Adres nesnesini göstermeye devam ediyor ve o nesnenin hem Ulke hem Sehir değeri dolu. Sağ panelin altında, özellik null ise NullReferenceException fırlatıldığını söyleyen kırmızı bir kutu var.</desc>
      <defs>
        <marker id="c413b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c413b-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="20" y="10" width="330" height="270" rx="10" />
      <rect class="n-ghost" x="370" y="10" width="330" height="270" rx="10" />

      <text class="t-sm t-b" x="185" y="34">new ile: yeni nesne atanır</text>
      <text class="t-xs t-mono" x="185" y="58">Adres = new Adres { Sehir = "İzmir" }</text>

      <rect class="n-strong" x="40" y="80" width="120" height="50" rx="6" />
      <text class="t-xs t-b" x="100" y="98">Musteri</text>
      <text class="t-xs t-mono" x="100" y="118">Adres</text>

      <rect class="n-ghost" x="200" y="80" width="135" height="50" rx="6" />
      <text class="t-xs t-muted" x="267" y="98">eski Adres</text>
      <text class="t-xs t-muted" x="267" y="118">Ulke = Türkiye</text>
      <path class="l l-thin l-dash" d="M160 105 H198" />

      <rect class="n-accent" x="200" y="164" width="135" height="66" rx="6" />
      <text class="t-xs t-b t-on-accent" x="267" y="182">yeni Adres</text>
      <text class="t-xs t-on-accent" x="267" y="200">Sehir = İzmir</text>
      <text class="t-xs t-on-accent" x="267" y="218">Ulke = (boş)</text>
      <path class="l-accent" d="M100 130 V197 H197" marker-end="url(#c413b-ah)" />

      <text class="t-xs t-muted" x="185" y="262">set erişimcisi gerekir; eski nesne bırakılır</text>

      <text class="t-sm t-b" x="535" y="34">new olmadan: var olan doldurulur</text>
      <text class="t-xs t-mono" x="535" y="58">Adres = { Sehir = "İzmir" }</text>

      <rect class="n-strong" x="390" y="80" width="120" height="50" rx="6" />
      <text class="t-xs t-b" x="450" y="98">Musteri</text>
      <text class="t-xs t-mono" x="450" y="118">Adres</text>

      <rect class="n-tip" x="550" y="80" width="135" height="66" rx="6" />
      <text class="t-xs t-b t-on-tip" x="617" y="98">aynı Adres</text>
      <text class="t-xs t-on-tip" x="617" y="116">Ulke = Türkiye</text>
      <text class="t-xs t-on-tip" x="617" y="134">Sehir = İzmir</text>
      <path class="l-tip" d="M510 105 H547" marker-end="url(#c413b-aht)" />

      <rect class="n-danger" x="390" y="180" width="295" height="50" rx="6" />
      <text class="t-xs t-on-danger" x="537" y="198">Adres null ise:</text>
      <text class="t-xs t-mono t-on-danger" x="537" y="216">NullReferenceException</text>

      <text class="t-xs t-muted" x="535" y="262">get yeter; set erişimcisi gerekmez</text>
    </svg>
  </DiagramFrame>
</template>
