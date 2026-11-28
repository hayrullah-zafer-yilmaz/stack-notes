<template>
  <DiagramFrame caption="Ders sınıfının tanımı, parçalarına ayrılmış halde. Başlıkta class sözcüğü ve sınıfın adı yazar. Gövdede durumu tutan alan, veriye denetimli erişim veren özellikler, her okunduğunda yeniden hesaplanan bir özellik, nesneyi hazırlayan yapıcı ve davranışı tanımlayan metotlar yer alır.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="opd3-title opd3-desc">
      <title id="opd3-title">Bir sınıf tanımının parçaları</title>
      <desc id="opd3-desc">Solda Ders sınıfının kodu var. Sağda her kod satırının karşısında bir etiket duruyor: başlık, alan, özellikler, hesaplanan özellik, yapıcı ve metot.</desc>

      <rect class="n-strong" x="20" y="20" width="430" height="280" rx="6" />
      <text class="t-xs t-mono t-start" x="36" y="46">class Ders</text>
      <text class="t-xs t-mono t-start" x="36" y="70">{</text>
      <text class="t-xs t-mono t-start" x="56" y="94">private readonly List&lt;string&gt; _ogrenciler = [];</text>
      <text class="t-xs t-mono t-start" x="56" y="130">public string Kod { get; }</text>
      <text class="t-xs t-mono t-start" x="56" y="154">public int Kontenjan { get; }</text>
      <text class="t-xs t-mono t-start" x="56" y="178">public int BosYer =&gt; Kontenjan - _ogrenciler.Count;</text>
      <text class="t-xs t-mono t-start" x="56" y="214">public Ders(string kod, int kontenjan) { ... }</text>
      <text class="t-xs t-mono t-start" x="56" y="250">public void Kaydet(string ogrenci) { ... }</text>
      <text class="t-xs t-mono t-start" x="36" y="274">}</text>

      <path class="l l-thin l-dash" d="M120 46 H480" />
      <path class="l l-thin l-dash" d="M396 94 H480" />
      <path class="l l-thin l-dash" d="M276 142 H480" />
      <path class="l l-thin l-dash" d="M420 178 H480" />
      <path class="l l-thin l-dash" d="M446 214 H480" />
      <path class="l l-thin l-dash" d="M420 250 H480" />

      <rect class="n" x="480" y="30" width="220" height="32" rx="6" />
      <text class="t-xs" x="590" y="46">başlık: class ve sınıfın adı</text>
      <rect class="n-accent" x="480" y="78" width="220" height="32" rx="6" />
      <text class="t-xs t-on-accent" x="590" y="94">alan: durumu tutar</text>
      <rect class="n-info" x="480" y="126" width="220" height="32" rx="6" />
      <text class="t-xs t-on-info" x="590" y="142">özellikler: denetimli erişim</text>
      <rect class="n-info" x="480" y="162" width="220" height="32" rx="6" />
      <text class="t-xs t-on-info" x="590" y="178">hesaplanan özellik: alanı yok</text>
      <rect class="n-tip" x="480" y="198" width="220" height="32" rx="6" />
      <text class="t-xs t-on-tip" x="590" y="214">yapıcı: ilk değerleri verir</text>
      <rect class="n-warn" x="480" y="234" width="220" height="32" rx="6" />
      <text class="t-xs t-on-warn" x="590" y="250">metot: davranışı tanımlar</text>
    </svg>
  </DiagramFrame>
</template>
