<template>
  <DiagramFrame caption="Ders sınıfının UML sınıf şemasındaki gösterimi. Kutunun üst bölmesinde sınıfın adı, ortasında nitelikleri, altında işlemleri yazar. Her üyenin önündeki işaret erişim düzeyini, adın önündeki eğik çizgi ise değerin hesaplandığını gösterir.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="opd5-title opd5-desc">
      <title id="opd5-title">Ders sınıfının UML sınıf şeması</title>
      <desc id="opd5-desc">Solda üç bölmeli bir UML kutusu var. Üst bölmede Ders adı, orta bölmede _ogrenciler, Kod, Kontenjan ve /BosYer nitelikleri, alt bölmede Ders yapıcısı ile Kaydet, KaydiSil ve Ozet işlemleri yazıyor. Sağda işaretlerin anlamları sıralanıyor: artı public, eksi private, diyez protected, tilde paket düzeyi, eğik çizgi türetilmiş değer.</desc>

      <rect class="n" x="20" y="20" width="330" height="276" rx="4" />
      <path class="l" d="M20 60 H350" />
      <path class="l" d="M20 168 H350" />
      <text class="t-b" x="185" y="40">Ders</text>
      <text class="t-xs t-muted t-end" x="340" y="74">nitelikler</text>
      <text class="t-xs t-muted t-end" x="340" y="182">işlemler</text>

      <text class="t-xs t-mono t-start" x="36" y="88">- _ogrenciler : List&lt;string&gt;</text>
      <text class="t-xs t-mono t-start" x="36" y="110">+ Kod : string</text>
      <text class="t-xs t-mono t-start" x="36" y="132">+ Kontenjan : int</text>
      <text class="t-xs t-mono t-start" x="36" y="154">+ /BosYer : int</text>

      <text class="t-xs t-mono t-start" x="36" y="204">+ Ders(kod : string, kontenjan : int)</text>
      <text class="t-xs t-mono t-start" x="36" y="228">+ Kaydet(ogrenci : string)</text>
      <text class="t-xs t-mono t-start" x="36" y="252">+ KaydiSil(ogrenci : string)</text>
      <text class="t-xs t-mono t-start" x="36" y="276">+ Ozet() : string</text>

      <text class="t-xs t-muted" x="545" y="34">işaretlerin anlamı</text>
      <rect class="n-strong" x="390" y="50" width="310" height="38" rx="6" />
      <text class="t-sm t-mono t-b t-start" x="406" y="69">+</text>
      <text class="t-xs t-start" x="432" y="69">public: herkes erişebilir</text>
      <rect class="n-strong" x="390" y="98" width="310" height="38" rx="6" />
      <text class="t-sm t-mono t-b t-start" x="406" y="117">-</text>
      <text class="t-xs t-start" x="432" y="117">private: yalnızca sınıfın kendisi</text>
      <rect class="n-strong" x="390" y="146" width="310" height="38" rx="6" />
      <text class="t-sm t-mono t-b t-start" x="406" y="165">#</text>
      <text class="t-xs t-start" x="432" y="165">protected: sınıf ve ondan türeyenler</text>
      <rect class="n-strong" x="390" y="194" width="310" height="38" rx="6" />
      <text class="t-sm t-mono t-b t-start" x="406" y="213">~</text>
      <text class="t-xs t-start" x="432" y="213">paket: C#'ta en yakını internal</text>
      <rect class="n-accent" x="390" y="242" width="310" height="38" rx="6" />
      <text class="t-sm t-mono t-b t-start t-on-accent" x="406" y="261">/</text>
      <text class="t-xs t-start t-on-accent" x="432" y="261">türetilmiş: değer hesaplanır</text>
    </svg>
  </DiagramFrame>
</template>
