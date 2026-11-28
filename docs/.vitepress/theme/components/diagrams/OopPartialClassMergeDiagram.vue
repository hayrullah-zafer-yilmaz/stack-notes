<template>
  <DiagramFrame caption="Musteri sınıfının iki parçası iki ayrı dosyada durur: biri sizin yazdığınız davranışı, öteki bir aracın ürettiği verileri ve yapıcıyı tutar. Derleyici parçaları birleştirir ve ortaya tek bir Musteri sınıfı çıkar. sealed yalnızca bir parçada yazılı olsa da bütün sınıf mühürlüdür.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="c318a-title c318a-desc">
      <title id="c318a-title">Kısmi sınıfın parçalarının tek sınıfta birleşmesi</title>
      <desc id="c318a-desc">Solda iki dosya kutusu var. Üstteki Musteri.cs kutusunda sealed partial class Musteri, Etiket ve EpostaGecerliMi metotları; alttaki Musteri.Veri.cs kutusunda partial class Musteri, Ad ve Eposta özellikleri ve yapıcı yazıyor. İki kutudan çıkan oklar ortadaki derleyici kutusunda buluşuyor. Derleyiciden çıkan ok, sağdaki sealed class Musteri kutusuna gidiyor; bu kutuda iki parçanın bütün üyeleri bir arada listeleniyor.</desc>
      <defs>
        <marker id="c318a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="160" y="20">Kaynak kodda: iki parça</text>
      <text class="t-sm t-b" x="580" y="20">Derlemeden sonra: tek sınıf</text>

      <rect class="n-strong" x="20" y="40" width="280" height="100" rx="6" />
      <text class="t-xs t-b" x="160" y="60">Musteri.cs: sizin parçanız</text>
      <text class="t-xs t-mono" x="160" y="84">sealed partial class Musteri</text>
      <text class="t-xs t-mono" x="160" y="104">Etiket()</text>
      <text class="t-xs t-mono" x="160" y="124">EpostaGecerliMi()</text>

      <rect class="n-strong" x="20" y="160" width="280" height="100" rx="6" />
      <text class="t-xs t-b" x="160" y="180">Musteri.Veri.cs: aracın ürettiği</text>
      <text class="t-xs t-mono" x="160" y="204">partial class Musteri</text>
      <text class="t-xs t-mono" x="160" y="224">Ad, Eposta</text>
      <text class="t-xs t-mono" x="160" y="244">Musteri(ad, eposta)</text>

      <path class="l" d="M300 90 H375 V121" marker-end="url(#c318a-ah)" />
      <path class="l" d="M300 210 H375 V179" marker-end="url(#c318a-ah)" />

      <rect class="n-info" x="325" y="125" width="100" height="50" rx="6" />
      <text class="t-xs t-b t-on-info" x="375" y="150">derleyici</text>

      <path class="l" d="M425 150 H456" marker-end="url(#c318a-ah)" />

      <rect class="n-accent" x="460" y="50" width="240" height="200" rx="6" />
      <text class="t-sm t-mono t-b t-on-accent" x="580" y="74">sealed class Musteri</text>
      <text class="t-xs t-mono t-on-accent" x="580" y="108">Ad, Eposta</text>
      <text class="t-xs t-mono t-on-accent" x="580" y="132">Musteri(ad, eposta)</text>
      <text class="t-xs t-mono t-on-accent" x="580" y="156">Etiket()</text>
      <text class="t-xs t-mono t-on-accent" x="580" y="180">EpostaGecerliMi()</text>
      <text class="t-xs t-on-accent" x="580" y="222">IsSealed: True</text>

      <text class="t-xs t-muted" x="360" y="284">Parçalar yalnızca kaynak kodda ayrıdır; çalışma anında tek bir sınıf vardır.</text>
    </svg>
  </DiagramFrame>
</template>
