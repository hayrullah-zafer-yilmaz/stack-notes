<template>
  <DiagramFrame caption="Klasör dosyasını, dosya da üst klasörünü gösteriyor. Solda kopyalananları hatırlamayan özyineleme: Klasörün kopyası dosyayı, dosyanın kopyası yine klasörü kopyalar ve çağrılar yığın dolana kadar sürer. Sağda bir sözlük her asıl nesnenin kopyasını tutar; dosyanın üst klasörü sözlükte bulunduğu için hazır kopya kullanılır ve özyineleme biter.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="c407b-title c407b-desc">
      <title id="c407b-title">Döngüsel referansı derin kopyalamak</title>
      <desc id="c407b-desc">Sol panelde Klasor.DerinKopya ve Dosya.DerinKopya çağrıları sırayla tekrar ederek aşağı doğru iniyor ve Stack overflow kutusunda bitiyor. Sağ panelde asıl nesneyi kopyasına eşleyen bir sözlük ve kopyalamanın üç adımı yazıyor.</desc>

      <rect class="n-ghost" x="20" y="10" width="330" height="270" rx="10" />
      <rect class="n-ghost" x="370" y="10" width="330" height="270" rx="10" />
      <text class="t-sm t-b t-danger" x="185" y="34">Hatırlamadan kopyalamak</text>
      <text class="t-sm t-b t-tip" x="535" y="34">Sözlükle kopyalamak</text>

      <rect class="n" x="44" y="54" width="230" height="28" rx="6" />
      <text class="t-xs t-mono t-start" x="56" y="72">Klasor.DerinKopya()</text>
      <rect class="n" x="60" y="88" width="230" height="28" rx="6" />
      <text class="t-xs t-mono t-start" x="72" y="106">Dosya.DerinKopya()</text>
      <rect class="n" x="76" y="122" width="230" height="28" rx="6" />
      <text class="t-xs t-mono t-start" x="88" y="140">Klasor.DerinKopya()</text>
      <rect class="n" x="92" y="156" width="230" height="28" rx="6" />
      <text class="t-xs t-mono t-start" x="104" y="174">Dosya.DerinKopya()</text>
      <text class="t-xs t-muted" x="207" y="204">... on binlerce kez ...</text>
      <rect class="n-danger" x="70" y="218" width="230" height="32" rx="6" />
      <text class="t-xs t-b t-mono t-on-danger" x="185" y="238">Stack overflow.</text>

      <rect class="n-strong" x="390" y="54" width="290" height="94" rx="8" />
      <text class="t-xs t-b" x="535" y="74">kopyalananlar: asıl → kopya</text>
      <rect class="n-plain" x="404" y="84" width="262" height="24" rx="4" />
      <text class="t-xs t-mono t-start" x="414" y="100">Klasor Belgeler → yeni Klasor</text>
      <rect class="n-plain" x="404" y="114" width="262" height="24" rx="4" />
      <text class="t-xs t-mono t-start" x="414" y="130">Dosya rapor.txt → yeni Dosya</text>

      <text class="t-xs t-start" x="392" y="176">1. Klasör kopyalanır, hemen sözlüğe yazılır.</text>
      <text class="t-xs t-start" x="392" y="198">2. Dosya kopyalanır, sözlüğe yazılır.</text>
      <text class="t-xs t-start" x="392" y="220">3. Dosyanın Ust'u istenir: Klasör sözlükte var,</text>
      <text class="t-xs t-start" x="408" y="240">hazır kopya kullanılır.</text>
      <text class="t-xs t-b t-tip" x="535" y="266">Döngü kopyada da korunur</text>
    </svg>
  </DiagramFrame>
</template>
