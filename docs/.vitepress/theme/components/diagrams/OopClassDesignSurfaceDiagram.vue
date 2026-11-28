<template>
  <DiagramFrame caption="Bitmiş Kupon sınıfının dış yüzeyi ve içi. Çağıran kod yalnızca yapıcıya, okunur özelliklere ve iki metoda ulaşır. Kullanım sayısını tutan alan ve kuralların denetimi içeride kalır. Bu sınırı aşmaya çalışan üç satırı derleyici reddeder: private alana erişim, salt okunur özelliğe atama ve mühürlü sınıftan türetme.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="c323c-title c323c-desc">
      <title id="c323c-title">Kupon sınıfının dış yüzeyi ve içi</title>
      <desc id="c323c-desc">Solda çağıran kod kutusu var ve ondan public sealed class Kupon kutusunun dış yüzey bölmesine bir ok gidiyor. Dış yüzeyde yapıcı, Kod, IndirimYuzdesi, SonGun, KullanimHakki, KalanHak özellikleri, KullanilabilirMi ve Uygula metotları listeleniyor. Sağdaki iç bölmede _kullanilan alanı ve kurallar var: yüzde 1 ile 50 arası, hak en az 1, süre ve kalan hak denetimi. Sol altta kırmızı kutuda üç derleme hatası: CS0122, CS0200 ve CS0509.</desc>
      <defs>
        <marker id="c323c-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="190" y="20" width="510" height="260" rx="8" />
      <text class="t-sm t-b t-mono" x="445" y="42">public sealed class Kupon</text>

      <rect class="n-info" x="206" y="62" width="250" height="202" rx="6" />
      <text class="t-sm t-b t-on-info" x="331" y="82">dış yüzey (public)</text>
      <text class="t-xs t-mono t-on-info t-start" x="220" y="108">Kupon(kod, indirimYuzdesi, ...)</text>
      <text class="t-xs t-mono t-on-info t-start" x="220" y="132">Kod, IndirimYuzdesi</text>
      <text class="t-xs t-mono t-on-info t-start" x="220" y="156">SonGun, KullanimHakki</text>
      <text class="t-xs t-mono t-on-info t-start" x="220" y="180">KalanHak</text>
      <text class="t-xs t-mono t-on-info t-start" x="220" y="204">KullanilabilirMi(bugun)</text>
      <text class="t-xs t-mono t-on-info t-start" x="220" y="228">Uygula(tutar, bugun)</text>
      <text class="t-xs t-on-info t-start" x="220" y="250">özellikler yalnızca get</text>

      <rect class="n-strong" x="470" y="62" width="214" height="202" rx="6" />
      <text class="t-sm t-b" x="577" y="82">iç (private)</text>
      <text class="t-xs t-mono t-start" x="484" y="108">_kullanilan</text>
      <text class="t-xs t-start" x="484" y="140">kurallar:</text>
      <text class="t-xs t-start" x="484" y="162">yüzde 1 ile 50 arası</text>
      <text class="t-xs t-start" x="484" y="184">kullanım hakkı en az 1</text>
      <text class="t-xs t-start" x="484" y="206">son gün geçmemiş</text>
      <text class="t-xs t-start" x="484" y="228">kalan hak sıfır değil</text>

      <rect class="n-plain" x="20" y="60" width="140" height="56" rx="6" />
      <text class="t-sm t-b" x="90" y="88">çağıran kod</text>
      <path class="l-accent" d="M160 88 H202" marker-end="url(#c323c-ah)" />

      <rect class="n-danger" x="20" y="160" width="160" height="104" rx="6" />
      <text class="t-xs t-b t-on-danger" x="100" y="180">derleyici reddeder</text>
      <text class="t-xs t-on-danger" x="100" y="204">✗ _kullanilan: CS0122</text>
      <text class="t-xs t-on-danger" x="100" y="226">✗ atama: CS0200</text>
      <text class="t-xs t-on-danger" x="100" y="248">✗ türetme: CS0509</text>
    </svg>
  </DiagramFrame>
</template>
