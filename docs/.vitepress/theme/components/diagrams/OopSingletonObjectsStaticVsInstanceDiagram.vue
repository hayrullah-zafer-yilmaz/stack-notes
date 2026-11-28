<template>
  <DiagramFrame caption="C#'ta statik sınıf ile tek örnekli sınıfın farkı. Statik sınıfın yalnızca türü vardır; bir değişkene atanamaz, bir arayüzü uygulayamaz, parametre ya da tür argümanı olamaz. Tek örnekli sınıfta ise Ornek alanı gerçek bir nesneyi gösterir; o nesne bir değişkene atanabilir, bir arayüzü uygulayabilir ve bir metoda verilebilir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="c415b-title c415b-desc">
      <title id="c415b-title">Statik sınıf ve tek örnekli sınıf</title>
      <desc id="c415b-desc">Sol panelde static class Ayarlar başlığı ve yalnızca tür kutusu var; altında üç kırmızı satır: değişkene atanamaz, arayüz uygulayamaz, parametre ya da tür argümanı olamaz. Sağ panelde sealed class Ayarlar başlığı var; tür kutusundaki Ornek alanından çıkan ok bir Ayarlar nesnesine gidiyor. Altında üç yeşil satır: değişkene atanır, arayüz uygulayabilir, metoda verilebilir.</desc>
      <defs>
        <marker id="c415b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="20" y="10" width="330" height="270" rx="10" />
      <rect class="n-ghost" x="370" y="10" width="330" height="270" rx="10" />

      <text class="t-sm t-b" x="185" y="36">static class Ayarlar</text>
      <rect class="n-strong" x="95" y="56" width="180" height="56" rx="6" />
      <text class="t-xs t-b" x="185" y="78">Ayarlar (yalnızca tür)</text>
      <text class="t-xs t-mono" x="185" y="98">static Dil</text>
      <text class="t-xs t-muted" x="185" y="134">nesne yok</text>

      <rect class="n-danger" x="40" y="152" width="290" height="32" rx="5" />
      <text class="t-xs t-on-danger" x="185" y="172">değişkene atanamaz (CS0119)</text>
      <rect class="n-danger" x="40" y="192" width="290" height="32" rx="5" />
      <text class="t-xs t-on-danger" x="185" y="212">arayüz uygulayamaz (CS0714)</text>
      <rect class="n-danger" x="40" y="232" width="290" height="32" rx="5" />
      <text class="t-xs t-on-danger" x="185" y="252">parametre ya da tür argümanı olamaz</text>

      <text class="t-sm t-b" x="535" y="36">sealed class Ayarlar</text>
      <rect class="n-strong" x="390" y="56" width="130" height="56" rx="6" />
      <text class="t-xs t-b" x="455" y="78">Ayarlar (tür)</text>
      <text class="t-xs t-mono" x="455" y="98">static Ornek</text>
      <rect class="n-accent" x="565" y="56" width="120" height="56" rx="6" />
      <text class="t-xs t-b t-on-accent" x="625" y="78">Ayarlar</text>
      <text class="t-xs t-on-accent" x="625" y="98">tek nesne</text>
      <path class="l-accent" d="M520 92 H562" marker-end="url(#c415b-ah)" />
      <text class="t-xs t-muted" x="535" y="134">private yapıcı, tek örnek</text>

      <rect class="n-tip" x="390" y="152" width="290" height="32" rx="5" />
      <text class="t-xs t-on-tip" x="535" y="172">değişkene atanır: var a = Ayarlar.Ornek</text>
      <rect class="n-tip" x="390" y="192" width="290" height="32" rx="5" />
      <text class="t-xs t-on-tip" x="535" y="212">arayüz uygulayabilir: IAyarlar</text>
      <rect class="n-tip" x="390" y="232" width="290" height="32" rx="5" />
      <text class="t-xs t-on-tip" x="535" y="252">metoda verilebilir, listeye konabilir</text>
    </svg>
  </DiagramFrame>
</template>
