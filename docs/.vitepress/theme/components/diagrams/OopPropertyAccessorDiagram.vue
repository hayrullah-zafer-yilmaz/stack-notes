<template>
  <DiagramFrame caption="Bir özelliğe yazmak set erişimcisini, onu okumak get erişimcisini çalıştırır. Derleyici bu erişimcileri set_Hedef ve get_Hedef adlı iki metoda dönüştürür. Değer, dışarıya kapalı _hedef destek alanında durur; set kuralı reddederse alan değişmez.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="opd10-title opd10-desc">
      <title id="opd10-title">Özellik erişimcileri ve destek alanı</title>
      <desc id="opd10-desc">Solda çağıran kod kutusunda iki satır var: termostat.Hedef = 24 ve var h = termostat.Hedef. Ortada Hedef özelliği kutusunun içinde set_Hedef ve get_Hedef metotları var. Sağda private _hedef destek alanı var. Atama satırından set_Hedef metoduna, oradan alana yazar etiketli bir ok gidiyor. Alandan get_Hedef metoduna okur etiketli bir ok, oradan da okuma satırına değer dönüyor. set ile get arasında 80 değerinin istisnayla reddedildiği yazıyor.</desc>
      <defs>
        <marker id="opd10-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="40" width="200" height="180" rx="6" />
      <text class="t-xs t-muted" x="120" y="60">çağıran kod</text>
      <text class="t-xs t-mono" x="120" y="90">termostat.Hedef = 24;</text>
      <text class="t-xs t-mono" x="120" y="180">var h = termostat.Hedef;</text>

      <rect class="n" x="280" y="20" width="220" height="220" rx="8" />
      <text class="t-sm t-b" x="390" y="40">Hedef özelliği</text>

      <rect class="n-info" x="296" y="60" width="188" height="60" rx="6" />
      <text class="t-xs t-mono t-on-info" x="390" y="80">set_Hedef(value)</text>
      <text class="t-xs t-on-info" x="390" y="102">kuralı denetle, sonra yaz</text>

      <text class="t-xs t-danger" x="390" y="138">80 verilirse: istisna</text>

      <rect class="n-tip" x="296" y="156" width="188" height="60" rx="6" />
      <text class="t-xs t-mono t-on-tip" x="390" y="176">get_Hedef()</text>
      <text class="t-xs t-on-tip" x="390" y="198">değeri döndür</text>

      <rect class="n-accent" x="560" y="70" width="140" height="120" rx="6" />
      <text class="t-sm t-mono t-b t-on-accent" x="630" y="104">_hedef</text>
      <text class="t-xs t-on-accent" x="630" y="132">destek alanı</text>
      <text class="t-xs t-mono t-on-accent" x="630" y="156">private</text>

      <path class="l" d="M220 90 H292" marker-end="url(#opd10-ah)" />
      <path class="l" d="M484 90 H520 V104 H556" marker-end="url(#opd10-ah)" />
      <text class="t-xs t-muted" x="522" y="78">yazar</text>
      <path class="l" d="M560 160 H520 V186 H488" marker-end="url(#opd10-ah)" />
      <text class="t-xs t-muted" x="522" y="204">okur</text>
      <path class="l" d="M296 186 H260 V180 H224" marker-end="url(#opd10-ah)" />
    </svg>
  </DiagramFrame>
</template>
