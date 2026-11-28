<template>
  <DiagramFrame caption="Soyut Odeme sınıfı üç tamamlanmış üye taşır: korumalı yapıcı, Tutar özelliği ve Makbuz metodu. Komisyon metodu ise gövdesiz bir boşluk olarak kalır. KartOdemesi ve HavaleOdemesi bu boşluğu override ile kendi hesaplarıyla doldurur. Eksik sınıftan nesne üretmek CS0144 hatası verir; boşluğu dolduran alt sınıftan nesne üretilebilir.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="c311a-title c311a-desc">
      <title id="c311a-title">Soyut sınıfın boşluğunu alt sınıfların doldurması</title>
      <desc id="c311a-desc">Solda abstract class Odeme kutusu: içinde mavi renkte yapıcı, Tutar ve Makbuz satırları, en altta kesik çizgili boş bir satır olarak abstract Komisyon. Sağda KartOdemesi ve HavaleOdemesi kutuları; her birinden çıkan ok, Odeme'deki kesik çizgili Komisyon satırına gider. Altta iki kutu: new Odeme(500) kırmızı, CS0144 hatası; new KartOdemesi(500) yeşil, bütün üyeler tamam.</desc>
      <defs>
        <marker id="c311a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="24" width="340" height="226" rx="6" />
      <text class="t-sm t-mono t-b" x="190" y="48">abstract class Odeme</text>

      <rect class="n-info" x="40" y="64" width="300" height="34" rx="6" />
      <text class="t-xs t-mono t-on-info" x="190" y="81">protected Odeme(int tutar)</text>
      <rect class="n-info" x="40" y="106" width="300" height="34" rx="6" />
      <text class="t-xs t-mono t-on-info" x="190" y="123">public int Tutar { get; }</text>
      <rect class="n-info" x="40" y="148" width="300" height="34" rx="6" />
      <text class="t-xs t-mono t-on-info" x="190" y="165">public string Makbuz()</text>
      <rect class="n-ghost" x="40" y="196" width="300" height="38" rx="6" />
      <text class="t-xs t-mono" x="190" y="211">public abstract int Komisyon();</text>
      <text class="t-xs t-muted" x="190" y="226">gövde yok: eksik parça</text>

      <text class="t-xs t-muted" x="570" y="40">eksik parçayı override ile doldurur</text>

      <rect class="n-accent" x="440" y="56" width="260" height="60" rx="6" />
      <text class="t-xs t-mono t-b t-on-accent" x="570" y="80">class KartOdemesi : Odeme</text>
      <text class="t-xs t-mono t-on-accent" x="570" y="100">Komisyon() =&gt; Tutar * 2 / 100</text>

      <rect class="n-accent" x="440" y="140" width="260" height="60" rx="6" />
      <text class="t-xs t-mono t-b t-on-accent" x="570" y="164">class HavaleOdemesi : Odeme</text>
      <text class="t-xs t-mono t-on-accent" x="570" y="184">Komisyon() =&gt; 5</text>

      <path class="l-accent" d="M440 86 H396 V208 H344" marker-end="url(#c311a-ah)" />
      <path class="l-accent" d="M440 170 H410 V222 H344" marker-end="url(#c311a-ah)" />

      <rect class="n-danger" x="20" y="268" width="340" height="48" rx="6" />
      <text class="t-xs t-mono t-on-danger" x="190" y="287">new Odeme(500)</text>
      <text class="t-xs t-on-danger" x="190" y="305">✗ CS0144: soyut sınıf örneklenemez</text>

      <rect class="n-tip" x="440" y="268" width="260" height="48" rx="6" />
      <text class="t-xs t-mono t-on-tip" x="570" y="287">new KartOdemesi(500)</text>
      <text class="t-xs t-on-tip" x="570" y="305">✓ bütün üyeler tamam</text>
    </svg>
  </DiagramFrame>
</template>
