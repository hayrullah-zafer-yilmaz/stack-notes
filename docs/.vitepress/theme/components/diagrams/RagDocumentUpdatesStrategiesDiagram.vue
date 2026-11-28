<template>
  <DiagramFrame caption="Bir belgenin parçalarını değiştirmenin üç yolu ve güncelleme sürerken gelen bir sorgunun ne gördüğü. Önce silmek, belgeyi bir süre aramadan düşürür. Önce eklemek, bir süre iki sürümü birden gösterir. Sürüm çevirmede yeni parçalar gizli yazılır ve aktif sürüm işaretçisi değiştiği anda görünür olur; sorgu her an tam olarak bir sürüm görür. Davranışlar sayfadaki kodun çıktısıyla aynıdır.">
    <svg viewBox="0 0 720 232" role="img" aria-labelledby="r06m-title r06m-desc">
      <title id="r06m-title">Üç güncelleme stratejisinde sorgunun gördüğü sürüm</title>
      <desc id="r06m-desc">Üç satır ve üç sütun. Sütunlar: güncellemeden önce, güncelleme sırasında ve sonra. Önce sil sonra ekle satırında: v1, hiçbiri, v2; yarıda kalırsa belge yok. Önce ekle sonra sil satırında: v1, v1 ve v2 birlikte, v2; yarıda kalırsa bayat parça kalır. Sürüm çevirme satırında: v1, v1 (v2 gizli yazılır), v2; yarıda kalırsa v1 görünür kalır.</desc>

      <text class="t-xs t-b t-muted" x="265" y="24">önce</text>
      <text class="t-xs t-b t-muted" x="430" y="24">güncelleme sırasında</text>
      <text class="t-xs t-b t-muted" x="620" y="24">sonra</text>

      <text class="t-xs t-b t-start" x="20" y="56">önce sil, sonra ekle</text>
      <text class="t-xs t-muted t-start" x="20" y="72">yarıda kalırsa: belge yok</text>
      <rect class="n-plain" x="210" y="40" width="110" height="40" rx="5" />
      <text class="t-sm" x="265" y="60">v1</text>
      <rect class="n-danger" x="330" y="40" width="200" height="40" rx="5" />
      <text class="t-xs t-on-danger" x="430" y="60">hiçbiri: belge görünmez</text>
      <rect class="n-tip" x="540" y="40" width="160" height="40" rx="5" />
      <text class="t-sm t-on-tip" x="620" y="60">v2</text>

      <text class="t-xs t-b t-start" x="20" y="110">önce ekle, sonra sil</text>
      <text class="t-xs t-muted t-start" x="20" y="126">yarıda kalırsa: bayat parça</text>
      <rect class="n-plain" x="210" y="94" width="110" height="40" rx="5" />
      <text class="t-sm" x="265" y="114">v1</text>
      <rect class="n-warn" x="330" y="94" width="200" height="40" rx="5" />
      <text class="t-xs t-on-warn" x="430" y="114">v1 + v2: çelişen iki sürüm</text>
      <rect class="n-tip" x="540" y="94" width="160" height="40" rx="5" />
      <text class="t-sm t-on-tip" x="620" y="114">v2</text>

      <text class="t-xs t-b t-start" x="20" y="164">sürüm çevirme</text>
      <text class="t-xs t-muted t-start" x="20" y="180">yarıda kalırsa: v1 kalır</text>
      <rect class="n-plain" x="210" y="148" width="110" height="40" rx="5" />
      <text class="t-sm" x="265" y="168">v1</text>
      <rect class="n-tip" x="330" y="148" width="200" height="40" rx="5" />
      <text class="t-xs t-on-tip" x="430" y="168">v1 (v2 gizli yazılır)</text>
      <rect class="n-tip" x="540" y="148" width="160" height="40" rx="5" />
      <text class="t-sm t-on-tip" x="620" y="168">v2</text>

      <path class="l-accent l-dash" d="M535 144 V194" />
      <text class="t-xs t-accent" x="535" y="214">işaretçi çevrilir</text>
    </svg>
  </DiagramFrame>
</template>
