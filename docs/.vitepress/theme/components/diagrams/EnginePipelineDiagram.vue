<template>
  <DiagramFrame caption="V8'in çalıştırma hattı: kaynak kod ayrıştırılıp AST'ye, oradan bytecode'a çevrilir ve Ignition ile yorumlanır. Sık çalışan (sıcak) kod, toplanan tip bilgisine göre Sparkplug, Maglev ve TurboFan katmanlarında makine koduna derlenir. Varsayım bozulursa optimize kod atılır ve yürütme bytecode'a döner (deoptimizasyon).">
    <svg viewBox="0 0 720 370" role="img" aria-labelledby="ep-title ep-desc">
      <title id="ep-title">V8 JavaScript motorunun derleme hattı</title>
      <desc id="ep-desc">Kaynak kod, ayrıştırıcı, AST ve Ignition yorumlayıcısı soldan sağa sıralanır. Ignition tip geri bildirimi toplar; sıcak kod Sparkplug, Maglev ve TurboFan derleyicilerine gider ve makine koduna dönüşür. TurboFan'dan Ignition'a kırmızı kesikli bir deoptimizasyon oku döner.</desc>
      <defs>
        <marker id="ep-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="ep-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="ep-ah-danger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="24" width="120" height="60" rx="6" />
      <text class="t-b" x="80" y="46">Kaynak kod</text>
      <text class="t-sm t-muted" x="80" y="66">.js metni</text>

      <rect class="n" x="165" y="24" width="135" height="60" rx="6" />
      <text class="t-b" x="232" y="46">Ayrıştırıcı</text>
      <text class="t-sm t-muted" x="232" y="66">lexer + parser</text>

      <rect class="n" x="325" y="24" width="90" height="60" rx="6" />
      <text class="t-b" x="370" y="46">AST</text>
      <text class="t-sm t-muted" x="370" y="66">ağaç yapısı</text>

      <rect class="n-accent" x="440" y="24" width="210" height="60" rx="6" />
      <text class="t-b t-on-accent" x="545" y="46">Ignition (yorumlayıcı)</text>
      <text class="t-sm t-on-accent" x="545" y="66">bytecode üretir ve çalıştırır</text>

      <path class="l" d="M140 54 H161" marker-end="url(#ep-ah)" />
      <path class="l" d="M300 54 H321" marker-end="url(#ep-ah)" />
      <path class="l" d="M415 54 H436" marker-end="url(#ep-ah)" />

      <rect class="n-ghost" x="440" y="110" width="210" height="44" rx="6" />
      <text class="t-sm" x="545" y="126">Tip geri bildirimi</text>
      <text class="t-xs t-muted" x="545" y="142">(feedback vector)</text>
      <path class="l" d="M545 84 V106" marker-end="url(#ep-ah)" />

      <path class="l-accent" d="M545 154 V180 H115 V200" marker-end="url(#ep-ah-accent)" />
      <path class="l-accent" d="M325 180 V200" marker-end="url(#ep-ah-accent)" />
      <path class="l-accent" d="M545 180 V200" marker-end="url(#ep-ah-accent)" />
      <text class="t-xs t-accent" x="220" y="168">sık çalışan (sıcak) kod</text>

      <rect class="n" x="20" y="204" width="190" height="64" rx="6" />
      <text class="t-b" x="115" y="226">Sparkplug</text>
      <text class="t-sm t-muted" x="115" y="248">temel derleyici · 2021</text>

      <rect class="n" x="230" y="204" width="190" height="64" rx="6" />
      <text class="t-b" x="325" y="226">Maglev</text>
      <text class="t-sm t-muted" x="325" y="248">orta katman · 2023</text>

      <rect class="n-accent" x="440" y="204" width="210" height="64" rx="6" />
      <text class="t-b t-on-accent" x="545" y="226">TurboFan</text>
      <text class="t-sm t-on-accent" x="545" y="248">üst katman optimizasyon</text>

      <path class="l" d="M115 268 V296" marker-end="url(#ep-ah)" />
      <path class="l" d="M325 268 V296" marker-end="url(#ep-ah)" />
      <path class="l" d="M545 268 V296" marker-end="url(#ep-ah)" />

      <rect class="n-tip" x="20" y="300" width="630" height="50" rx="6" />
      <text class="t-b t-on-tip" x="335" y="318">Makine kodu</text>
      <text class="t-xs t-on-tip" x="335" y="336">işlemcinin doğrudan çalıştırdığı komutlar (x64, ARM64…)</text>

      <path class="l-danger l-dash" d="M650 236 H690 V54 H654" marker-end="url(#ep-ah-danger)" />
      <text class="t-xs t-danger" x="704" y="145" transform="rotate(-90 704 145)">deoptimizasyon</text>
    </svg>
  </DiagramFrame>
</template>
