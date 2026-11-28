<template>
  <DiagramFrame caption="Java'da aynı işi yapan anonim sınıf ve lambda. Anonim sınıf tam bir sınıf gövdesidir: alan ve birden çok metot taşıyabilir, derleyici ona Selam$1 gibi bir ad verir. Lambda yalnızca işlevsel arayüzün tek metodunun gövdesidir; alan taşımaz. Tek metot ve durum yoksa lambda, alan, ek metot ya da birden çok soyut metot gerekiyorsa anonim sınıf seçilir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="c316b-title c316b-desc">
      <title id="c316b-title">Java'da anonim sınıf ve lambda</title>
      <desc id="c316b-desc">İki sütun. Solda Selamlayici arayüzünü uygulayan, sayac alanı ve selamla metodu olan bir anonim sınıfın kodu ve altında derleyicinin Selam$1 adlı bir sınıf ürettiğini söyleyen kutu var. Sağda tek satırlık bir lambda ve altında işlevsel arayüzün tek metoduna dönüştüğünü, alan taşımadığını söyleyen kutu var. En altta seçim kuralı yazıyor.</desc>
      <defs>
        <marker id="c316b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="185" y="24">Anonim sınıf</text>
      <rect class="n-strong" x="20" y="40" width="330" height="112" rx="6" />
      <text class="t-xs t-mono t-start" x="36" y="60">new Selamlayici() {</text>
      <text class="t-xs t-mono t-start" x="36" y="80">    private int sayac = 0;</text>
      <text class="t-xs t-mono t-start" x="36" y="100">    public String selamla(String ad) {</text>
      <text class="t-xs t-mono t-start" x="36" y="120">        sayac++; return ...; }</text>
      <text class="t-xs t-mono t-start" x="36" y="140">};</text>
      <path class="l" d="M185 152 V178" marker-end="url(#c316b-ah)" />
      <rect class="n-info" x="40" y="182" width="290" height="60" rx="6" />
      <text class="t-xs t-on-info" x="185" y="202">derleyici bir sınıf üretir: Selam$1</text>
      <text class="t-xs t-on-info" x="185" y="224">alan ve birden çok metot taşıyabilir</text>

      <path class="l l-thin l-dash" d="M360 40 V244" />

      <text class="t-sm t-b" x="535" y="24">Lambda (Java SE 8)</text>
      <rect class="n-strong" x="370" y="40" width="330" height="112" rx="6" />
      <text class="t-xs t-mono" x="535" y="86">ad -&gt; kalip + ", " + ad</text>
      <text class="t-xs t-muted" x="535" y="112">yalnızca tek metodun gövdesi</text>
      <path class="l" d="M535 152 V178" marker-end="url(#c316b-ah)" />
      <rect class="n-tip" x="390" y="182" width="290" height="60" rx="6" />
      <text class="t-xs t-on-tip" x="535" y="202">işlevsel arayüzün tek metoduna dönüşür</text>
      <text class="t-xs t-on-tip" x="535" y="224">alan taşımaz, yalnızca davranıştır</text>

      <text class="t-xs t-muted" x="360" y="272">Tek metot, durum yok: lambda. Alan, ek metot ya da birden çok soyut metot: anonim sınıf.</text>
    </svg>
  </DiagramFrame>
</template>
