<template>
  <DiagramFrame caption="for başlığındaki iki noktalı virgül deyim sonlandırmaz; başlığı başlatma, koşul ve güncelleme olarak üç bölüme ayırır. Bölümler boş bırakılabilir ama iki noktalı virgül her zaman yazılmalıdır: for (;;). Alt satır, bu üç bölümün hangi sırayla çalıştığını gösterir.">
    <svg viewBox="0 0 720 272" role="img" aria-labelledby="d2-title d2-desc">
      <title id="d2-title">for başlığındaki noktalı virgüller</title>
      <desc id="d2-desc">for (let i = 0; i &lt; 3; i++) başlığı parçalara ayrılmıştır: let i = 0 başlatma, i &lt; 3 koşul, i++ güncelleme bölümüdür; aralarındaki iki noktalı virgül ayırıcı olarak işaretlenmiştir. Altta dört kutu çalışma sırasını gösterir: başlatma bir kez çalışır, sonra koşul, gövde ve güncelleme gelir; güncellemeden koşula geri dönen bir ok vardır.</desc>
      <defs>
        <marker id="d2-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="d2-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-warn" x="313" y="40">ayırıcı</text>
      <text class="t-xs t-warn" x="423" y="40">ayırıcı</text>

      <rect class="n-plain" x="131" y="52" width="56" height="44" rx="6" />
      <text class="t-mono" x="159" y="74">for (</text>

      <rect class="n-info" x="193" y="52" width="100" height="44" rx="6" />
      <text class="t-mono t-on-info" x="243" y="74">let i = 0</text>

      <rect class="n-warn" x="299" y="52" width="28" height="44" rx="4" />
      <text class="t-mono t-b t-on-warn" x="313" y="74">;</text>

      <rect class="n-info" x="333" y="52" width="70" height="44" rx="6" />
      <text class="t-mono t-on-info" x="368" y="74">i &lt; 3</text>

      <rect class="n-warn" x="409" y="52" width="28" height="44" rx="4" />
      <text class="t-mono t-b t-on-warn" x="423" y="74">;</text>

      <rect class="n-info" x="443" y="52" width="60" height="44" rx="6" />
      <text class="t-mono t-on-info" x="473" y="74">i++</text>

      <rect class="n-plain" x="509" y="52" width="80" height="44" rx="6" />
      <text class="t-mono" x="549" y="74">) { … }</text>

      <text class="t-sm t-b" x="243" y="114">başlatma</text>
      <text class="t-xs t-muted" x="243" y="130">(initialization)</text>
      <text class="t-sm t-b" x="368" y="114">koşul</text>
      <text class="t-xs t-muted" x="368" y="130">(condition)</text>
      <text class="t-sm t-b" x="473" y="114">güncelleme</text>
      <text class="t-xs t-muted" x="473" y="130">(update)</text>
      <text class="t-sm t-b" x="549" y="114">gövde</text>
      <text class="t-xs t-muted" x="549" y="130">(body)</text>

      <text class="t-b" x="360" y="156">Çalışma sırası</text>

      <rect class="n" x="40" y="170" width="130" height="48" rx="6" />
      <text class="t-sm t-b" x="105" y="186">1 · başlatma</text>
      <text class="t-xs t-muted" x="105" y="204">yalnızca bir kez</text>

      <rect class="n" x="210" y="170" width="130" height="48" rx="6" />
      <text class="t-sm t-b" x="275" y="186">2 · koşul</text>
      <text class="t-xs t-muted" x="275" y="204">false ise döngü biter</text>

      <rect class="n" x="380" y="170" width="130" height="48" rx="6" />
      <text class="t-sm t-b" x="445" y="186">3 · gövde</text>
      <text class="t-xs t-muted" x="445" y="204">koşul true ise</text>

      <rect class="n" x="550" y="170" width="130" height="48" rx="6" />
      <text class="t-sm t-b" x="615" y="186">4 · güncelleme</text>
      <text class="t-xs t-muted" x="615" y="204">sonra koşula dön</text>

      <path class="l" d="M170 194 H206" marker-end="url(#d2-ah)" />
      <path class="l" d="M340 194 H376" marker-end="url(#d2-ah)" />
      <path class="l" d="M510 194 H546" marker-end="url(#d2-ah)" />
      <path class="l-accent" d="M615 218 V242 H275 V222" marker-end="url(#d2-ah-accent)" />
      <text class="t-xs t-accent" x="445" y="256">her turun sonunda koşul yeniden denetlenir</text>
    </svg>
  </DiagramFrame>
</template>
