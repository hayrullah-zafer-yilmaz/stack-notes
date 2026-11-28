<template>
  <DiagramFrame caption="Yalnızca özel yapıcısı olan soyut Sonuc sınıfından yalnızca kendi içinde tanımlanan Basari ve Hata türeyebilir. Dışarıdaki Iptal sınıfı özel yapıcıya ulaşamadığı için derlenmez. Liste kapalıdır, ama derleyici bunu bir kural olarak bilmediği için switch yine de bir _ kolu ister.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="c506b-title c506b-desc">
      <title id="c506b-title">Özel yapıcıyla kapalı hiyerarşi</title>
      <desc id="c506b-desc">Soldaki büyük kutu abstract class Sonuc. İçinde üstte private Sonuc() yapıcısı, altta iç içe tanımlanmış sealed class Basari ve sealed class Hata kutuları var; ikisinden de yapıcıya base() okları çıkıyor. Sağda sınıfın dışında class Iptal : Sonuc kutusu CS0122 hatası veriyor; çizgisi Sonuc kutusunun sınırında duruyor. Altta switch ifadesinin yine de _ kolu istediği yazıyor.</desc>
      <defs>
        <marker id="c506b-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="20" width="460" height="196" rx="10" />
      <text class="t-sm t-b t-mono" x="250" y="40">abstract class Sonuc</text>

      <rect class="n-accent" x="150" y="58" width="200" height="38" rx="8" />
      <text class="t-xs t-mono t-on-accent" x="250" y="77">private Sonuc() { }</text>

      <rect class="n-tip" x="50" y="140" width="180" height="56" rx="8" />
      <text class="t-xs t-b t-mono t-on-tip" x="140" y="158">sealed class Basari</text>
      <text class="t-xs t-on-tip" x="140" y="178">iç içe: base() izinli</text>

      <rect class="n-tip" x="270" y="140" width="180" height="56" rx="8" />
      <text class="t-xs t-b t-mono t-on-tip" x="360" y="158">sealed class Hata</text>
      <text class="t-xs t-on-tip" x="360" y="178">iç içe: base() izinli</text>

      <path class="l-tip" d="M140 140 L208 99" marker-end="url(#c506b-aht)" />
      <path class="l-tip" d="M360 140 L292 99" marker-end="url(#c506b-aht)" />

      <rect class="n-danger" x="520" y="110" width="180" height="76" rx="8" />
      <text class="t-xs t-mono t-on-danger" x="610" y="130">class Iptal : Sonuc</text>
      <text class="t-xs t-b t-on-danger" x="610" y="149">CS0122</text>
      <text class="t-xs t-on-danger" x="610" y="168">dışarıdan türetilemez</text>

      <path class="l-danger" d="M520 148 L488 148" />
      <path class="l-danger" d="M488 138 L488 158" />

      <text class="t-xs t-muted" x="360" y="242">Kapalı liste: Basari ve Hata · switch yine de _ kolu ister (CS8509)</text>
    </svg>
  </DiagramFrame>
</template>
