<template>
  <DiagramFrame caption="Bir VadeliHesap nesnesi üç katmandan oluşur: object'ten gelen üyeler, Hesap'tan gelen üyeler ve VadeliHesap'ın kendi üyeleri. Hesap'ın özel _bakiye alanı da nesnenin içindedir ve değeri 1030'dur; ama VadeliHesap'ın kodu ona dokunamaz, ona yalnızca Bakiye ve ParaYatir üzerinden ulaşır. Yapıcılar ise hiçbir katmanda devralınmaz.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="c314a-title c314a-desc">
      <title id="c314a-title">Türetilmiş bir nesnenin katmanları</title>
      <desc id="c314a-desc">Solda büyük bir kutu: new VadeliHesap nesnesi. İçinde üstten alta üç katman: object'ten gelenler (ToString, Equals, GetHashCode, GetType), Hesap'tan gelenler (private _bakiye 1030, No, Bakiye, ParaYatir) ve VadeliHesap'ın kendi üyeleri (FaizOrani, FaizEkle). Sağda notlar: _bakiye satırına bağlı bir not, alan nesnede var ama VadeliHesap'tan erişilemez, CS0122; Hesap katmanına bağlı bir not, public üyeler VadeliHesap'ın kendi üyesi gibi çağrılır; ayrı bir uyarı kutusu, devralınmayanlar: örnek yapıcıları, statik yapıcı, sonlandırıcı.</desc>

      <rect class="n-strong" x="20" y="16" width="370" height="268" rx="6" />
      <text class="t-sm t-mono t-b" x="205" y="38">new VadeliHesap("TR-001", 3)</text>

      <rect class="n-plain" x="36" y="52" width="338" height="50" rx="6" />
      <text class="t-xs t-b t-start" x="48" y="70">object'ten gelenler</text>
      <text class="t-xs t-mono t-muted t-start" x="48" y="90">ToString, Equals, GetHashCode, GetType</text>

      <rect class="n-info" x="36" y="112" width="338" height="96" rx="6" />
      <text class="t-xs t-b t-on-info t-start" x="48" y="130">Hesap'tan gelenler</text>
      <rect class="n-danger" x="48" y="140" width="314" height="28" rx="4" />
      <text class="t-xs t-mono t-on-danger t-start" x="58" y="155">private int _bakiye = 1030</text>
      <text class="t-xs t-on-danger t-end" x="352" y="155">erişilemez</text>
      <text class="t-xs t-mono t-on-info t-start" x="48" y="192">No, Bakiye, ParaYatir(int tutar)</text>

      <rect class="n-accent" x="36" y="218" width="338" height="54" rx="6" />
      <text class="t-xs t-b t-on-accent t-start" x="48" y="236">VadeliHesap'ın kendi üyeleri</text>
      <text class="t-xs t-mono t-on-accent t-start" x="48" y="258">FaizOrani, FaizEkle()</text>

      <path class="l l-thin l-dash" d="M362 154 H426" />
      <rect class="n" x="426" y="128" width="276" height="52" rx="6" />
      <text class="t-xs" x="564" y="149">alan nesnenin içinde var, ama</text>
      <text class="t-xs" x="564" y="167">VadeliHesap'ın kodu dokunamaz: CS0122</text>

      <path class="l l-thin l-dash" d="M374 192 H426 V204" />
      <rect class="n" x="426" y="204" width="276" height="52" rx="6" />
      <text class="t-xs" x="564" y="225">public üyeler, VadeliHesap'ın</text>
      <text class="t-xs" x="564" y="243">kendi üyesi gibi çağrılır</text>

      <rect class="n-warn" x="426" y="16" width="276" height="92" rx="6" />
      <text class="t-xs t-b t-on-warn" x="564" y="38">devralınmayanlar</text>
      <text class="t-xs t-on-warn" x="564" y="60">örnek yapıcıları</text>
      <text class="t-xs t-on-warn" x="564" y="78">statik yapıcı</text>
      <text class="t-xs t-on-warn" x="564" y="96">sonlandırıcı</text>
    </svg>
  </DiagramFrame>
</template>
