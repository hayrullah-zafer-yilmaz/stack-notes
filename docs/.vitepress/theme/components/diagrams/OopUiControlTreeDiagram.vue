<template>
  <DiagramFrame caption="Bir arayüzün iki ayrı ağacı. Solda kodda yazılan sınıf hiyerarşisi: dört denetim sınıfı da soyut Kontrol sınıfından türer. Sağda program çalışırken oluşan nesne ağacı: pencere bir paneldir, çocukları bir etiket, bir metin kutusu ve iki düğmeli bir iç paneldir. pencere.Ciz(0) çağrısı bu ağacı yukarıdan aşağı dolaşır ve her nesne kendini kendi sınıfının yazdığı biçimde çizer.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="opc4-title opc4-desc">
      <title id="opc4-title">Denetim sınıfları ve çalışma anındaki nesne ağacı</title>
      <desc id="opc4-desc">Solda Kontrol adlı soyut sınıf ve ondan türeyen Etiket, MetinKutusu, Dugme ve Panel sınıfları. Sağda nesne ağacı: en üstte Giriş penceresi adlı Panel; altında Kullanıcı adı etiketi, 20 karakterlik metin kutusu ve Düğmeler paneli; Düğmeler panelinin altında Giriş ve İptal düğmeleri. Altta Ciz çağrısının ağacı yukarıdan aşağı dolaştığı yazılı.</desc>
      <defs>
        <marker id="opc4-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b" x="125" y="22">Sınıflar (kodda)</text>

      <rect class="n-strong" x="40" y="40" width="170" height="40" rx="6" />
      <text class="t-sm t-mono t-b" x="125" y="54">Kontrol</text>
      <text class="t-xs t-muted" x="125" y="70">abstract, Ciz()</text>

      <path class="l" d="M60 262 V84" marker-end="url(#opc4-ah)" />
      <text class="t-xs t-muted t-start" x="66" y="96">türer</text>

      <path class="l" d="M60 128 H90" />
      <rect class="n" x="90" y="112" width="150" height="32" rx="6" />
      <text class="t-sm t-mono" x="165" y="128">Etiket</text>

      <path class="l" d="M60 172 H90" />
      <rect class="n" x="90" y="156" width="150" height="32" rx="6" />
      <text class="t-sm t-mono" x="165" y="172">MetinKutusu</text>

      <path class="l" d="M60 216 H90" />
      <rect class="n" x="90" y="200" width="150" height="32" rx="6" />
      <text class="t-sm t-mono" x="165" y="216">Dugme</text>

      <path class="l" d="M60 262 H90" />
      <rect class="n" x="90" y="246" width="150" height="32" rx="6" />
      <text class="t-sm t-mono" x="165" y="262">Panel</text>

      <path class="l-thin l-dash" d="M270 10 V310" />

      <text class="t-b" x="500" y="22">Nesneler (çalışma anında)</text>

      <rect class="n-accent" x="400" y="40" width="200" height="40" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="500" y="54">Panel</text>
      <text class="t-sm t-on-accent" x="500" y="70">Giriş penceresi</text>

      <path class="l" d="M500 80 V98 H357 V118" marker-end="url(#opc4-ah)" />
      <path class="l" d="M500 80 V118" marker-end="url(#opc4-ah)" />
      <path class="l" d="M500 98 H635 V118" marker-end="url(#opc4-ah)" />

      <rect class="n" x="295" y="122" width="125" height="40" rx="6" />
      <text class="t-xs t-mono t-muted" x="357" y="136">Etiket</text>
      <text class="t-sm" x="357" y="152">Kullanıcı adı</text>

      <rect class="n" x="438" y="122" width="125" height="40" rx="6" />
      <text class="t-xs t-mono t-muted" x="500" y="136">MetinKutusu</text>
      <text class="t-sm" x="500" y="152">20 karakter</text>

      <rect class="n-accent" x="575" y="122" width="125" height="40" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="637" y="136">Panel</text>
      <text class="t-sm t-on-accent" x="637" y="152">Düğmeler</text>

      <path class="l" d="M637 162 V180 H585 V200" marker-end="url(#opc4-ah)" />
      <path class="l" d="M637 180 H672 V200" marker-end="url(#opc4-ah)" />

      <rect class="n" x="545" y="204" width="80" height="40" rx="6" />
      <text class="t-xs t-mono t-muted" x="585" y="218">Dugme</text>
      <text class="t-sm" x="585" y="234">Giriş</text>

      <rect class="n" x="632" y="204" width="80" height="40" rx="6" />
      <text class="t-xs t-mono t-muted" x="672" y="218">Dugme</text>
      <text class="t-sm" x="672" y="234">İptal</text>

      <rect class="n-tip" x="295" y="266" width="417" height="40" rx="6" />
      <text class="t-sm t-mono t-on-tip" x="503" y="286">pencere.Ciz(0) → çocuklar → torunlar</text>
    </svg>
  </DiagramFrame>
</template>
