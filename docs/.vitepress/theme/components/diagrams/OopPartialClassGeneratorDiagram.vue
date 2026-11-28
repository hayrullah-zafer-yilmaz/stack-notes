<template>
  <DiagramFrame caption="Siz Dogrulayici sınıfında yalnızca gövdesiz bir kısmi metot bildirirsiniz. Regex kaynak üreteci derleme sırasında bu bildirimi okur ve RegexGenerator.g.cs adında yeni bir dosya ekler: Bu dosyada Dogrulayici'nin ikinci parçası ve eşleştirmeyi yapan, Regex'ten türemiş Desen_0 sınıfı vardır. Derleyici iki dosyayı birlikte derler; Desen() artık gövdelidir.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="c318b-title c318b-desc">
      <title id="c318b-title">Kaynak üretecinin kısmi sınıfa ikinci parçayı eklemesi</title>
      <desc id="c318b-desc">Üst sırada soldan sağa üç kutu var. Soldaki Dogrulayici.cs kutusunda GeneratedRegex niteliği ve gövdesiz static partial Regex Desen bildirimi yazıyor. Ortadaki kutu derleme sırasında çalışan kaynak üretecidir. Sağdaki RegexGenerator.g.cs kutusunda partial class Dogrulayici, Desen metodunun gövdesi ve file sealed class Desen_0 : Regex yazıyor. Soldaki ve sağdaki kutulardan inen oklar alttaki derleyici kutusunda buluşuyor; derleyiciden çıkan ok en alttaki tek Dogrulayici sınıfı kutusuna gidiyor.</desc>
      <defs>
        <marker id="c318b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="360" y="20">Kaynak üreteci ikinci parçayı yazar</text>

      <rect class="n-strong" x="20" y="40" width="260" height="100" rx="6" />
      <text class="t-xs t-b" x="150" y="58">Dogrulayici.cs: sizin parçanız</text>
      <text class="t-xs t-mono" x="150" y="82">[GeneratedRegex(...)]</text>
      <text class="t-xs t-mono" x="150" y="102">static partial Regex Desen();</text>
      <text class="t-xs t-muted" x="150" y="124">gövde yok</text>

      <path class="l" d="M280 90 H306" marker-end="url(#c318b-ah)" />

      <rect class="n-info" x="310" y="60" width="120" height="60" rx="6" />
      <text class="t-xs t-b t-on-info" x="370" y="82">kaynak üreteci</text>
      <text class="t-xs t-on-info" x="370" y="100">derleme sırasında</text>

      <path class="l" d="M430 90 H456" marker-end="url(#c318b-ah)" />

      <rect class="n-warn" x="460" y="40" width="240" height="100" rx="6" />
      <text class="t-xs t-b t-on-warn" x="580" y="58">RegexGenerator.g.cs: üretilen</text>
      <text class="t-xs t-mono t-on-warn" x="580" y="82">partial class Dogrulayici</text>
      <text class="t-xs t-mono t-on-warn" x="580" y="102">Desen() =&gt; Desen_0.Instance</text>
      <text class="t-xs t-mono t-on-warn" x="580" y="124">file sealed class Desen_0 : Regex</text>

      <path class="l" d="M150 140 V215 H296" marker-end="url(#c318b-ah)" />
      <path class="l" d="M580 140 V215 H444" marker-end="url(#c318b-ah)" />

      <rect class="n-info" x="300" y="190" width="140" height="50" rx="6" />
      <text class="t-xs t-b t-on-info" x="370" y="215">derleyici</text>

      <path class="l" d="M370 240 V262" marker-end="url(#c318b-ah)" />

      <rect class="n-accent" x="200" y="266" width="340" height="52" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="370" y="284">static class Dogrulayici</text>
      <text class="t-xs t-on-accent" x="370" y="304">tek sınıf: Desen() artık gövdeli</text>
    </svg>
  </DiagramFrame>
</template>
