<template>
  <DiagramFrame caption="Sıralı bölme. Birinci adım kişinin ekibini buluyor; bu ara cevap ikinci adımın sorgusuna giriyor ve ikinci adım doğru nöbet parçasını getiriyor. Ara cevap bulunamazsa hat duruyor ve bulamadım diyor; özgün soruyla devam etmek kendinden emin bir yanlış cevap üretti.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="r07n-title r07n-desc">
      <title id="r07n-title">İki adımlı sıralı bölme ve ara cevap koruması</title>
      <desc id="r07n-desc">Soldan sağa: soru, Murat Demir'in ekibi hangi gün nöbet tutuyor. Birinci adım: Murat Demir hangi ekibin yöneticisi, sonuç ekip 1. Ara cevap: Veri. İkinci adım: Veri ekibi hangi gün nöbet tutuyor, sonuç nobet 2. Cevap: pazar. Ara cevap kutusundan aşağıya kesik çizgiyle bir koruma kutusu: ara cevap yoksa dur, YOK.</desc>
      <defs>
        <marker id="r07n-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="15" y="40" width="130" height="80" rx="8" />
      <text class="t-xs t-muted" x="80" y="58">soru</text>
      <text class="t-xs" x="80" y="76">Murat Demir'in</text>
      <text class="t-xs" x="80" y="92">ekibi hangi gün</text>
      <text class="t-xs" x="80" y="108">nöbet tutuyor?</text>

      <path class="l" d="M145 80 H161" marker-end="url(#r07n-ah)" />
      <rect class="n-info" x="165" y="40" width="150" height="80" rx="8" />
      <text class="t-xs t-b t-on-info" x="240" y="56">1. adım</text>
      <text class="t-xs t-on-info" x="240" y="74">Murat Demir hangi</text>
      <text class="t-xs t-on-info" x="240" y="90">ekibin yöneticisi?</text>
      <text class="t-xs t-mono t-on-info" x="240" y="108">ekip#1</text>

      <path class="l" d="M315 80 H331" marker-end="url(#r07n-ah)" />
      <rect class="n-warn" x="335" y="55" width="90" height="50" rx="8" />
      <text class="t-xs t-on-warn" x="380" y="72">ara cevap</text>
      <text class="t-sm t-b t-on-warn" x="380" y="92">Veri</text>

      <path class="l" d="M425 80 H441" marker-end="url(#r07n-ah)" />
      <rect class="n-info" x="445" y="40" width="150" height="80" rx="8" />
      <text class="t-xs t-b t-on-info" x="520" y="56">2. adım</text>
      <text class="t-xs t-on-info" x="520" y="74">Veri ekibi hangi gün</text>
      <text class="t-xs t-on-info" x="520" y="90">nöbet tutuyor?</text>
      <text class="t-xs t-mono t-on-info" x="520" y="108">nobet#2</text>

      <path class="l" d="M595 80 H611" marker-end="url(#r07n-ah)" />
      <rect class="n-tip" x="615" y="55" width="90" height="50" rx="8" />
      <text class="t-xs t-on-tip" x="660" y="72">cevap</text>
      <text class="t-sm t-b t-on-tip" x="660" y="92">pazar</text>

      <path class="l-dash" d="M380 105 V156" marker-end="url(#r07n-ah)" />
      <rect class="n-danger" x="300" y="160" width="160" height="50" rx="8" />
      <text class="t-xs t-b t-on-danger" x="380" y="178">ara cevap yoksa dur</text>
      <text class="t-xs t-on-danger" x="380" y="196">cevap: YOK</text>

      <text class="t-xs t-muted t-start" x="15" y="170">Ayşe Kaya bilgi</text>
      <text class="t-xs t-muted t-start" x="15" y="186">tabanında yok:</text>
      <text class="t-xs t-muted t-start" x="15" y="202">1. adımda durulur.</text>

      <text class="t-xs t-muted t-start" x="480" y="170">Korumasız sürüm özgün</text>
      <text class="t-xs t-muted t-start" x="480" y="186">soruyla devam etti ve</text>
      <text class="t-xs t-muted t-start" x="480" y="202">"cumartesi" dedi.</text>
    </svg>
  </DiagramFrame>
</template>
