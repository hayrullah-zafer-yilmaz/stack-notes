<template>
  <DiagramFrame caption="İki dilin çalıştırma modeli. Java kodu geliştiricinin makinesinde javac ile bytecode'a derlenir ve .class/.jar olarak dağıtılır; JVM bu bytecode'u yorumlar ve JIT ile makine koduna çevirir. JavaScript kaynak kodu olduğu gibi dağıtılır; ayrıştırma, bytecode üretimi ve JIT derleme tamamen çalışma anında, motorun içinde olur.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="jj-title jj-desc">
      <title id="jj-title">Java ve JavaScript'in derleme ve çalıştırma hatları</title>
      <desc id="jj-desc">Üstte Java: .java kaynak, javac, .class bytecode, JVM, makine kodu. Altta JavaScript: .js kaynak, parser, bytecode, yorumlayıcı ve JIT, makine kodu; JIT'ten bytecode'a geri dönen kesikli deoptimizasyon oku.</desc>
      <defs>
        <marker id="jj-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="jj-ah-danger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-lg t-start" x="20" y="22">Java</text>

      <rect class="n-info" x="20" y="40" width="118" height="50" rx="6" />
      <text class="t-sm t-b t-on-info" x="79" y="58">.java</text>
      <text class="t-xs t-on-info" x="79" y="76">kaynak kod</text>

      <rect class="n" x="164" y="40" width="118" height="50" rx="6" />
      <text class="t-sm t-b" x="223" y="58">javac</text>
      <text class="t-xs t-muted" x="223" y="76">derleyici</text>

      <rect class="n" x="308" y="40" width="118" height="50" rx="6" />
      <text class="t-sm t-b" x="367" y="58">.class / .jar</text>
      <text class="t-xs t-muted" x="367" y="76">bytecode</text>

      <rect class="n-accent" x="452" y="40" width="118" height="50" rx="6" />
      <text class="t-sm t-b t-on-accent" x="511" y="58">JVM</text>
      <text class="t-xs t-on-accent" x="511" y="76">yorumlayıcı + JIT</text>

      <rect class="n-tip" x="596" y="40" width="118" height="50" rx="6" />
      <text class="t-sm t-b t-on-tip" x="655" y="58">Makine kodu</text>
      <text class="t-xs t-on-tip" x="655" y="76">CPU çalıştırır</text>

      <path class="l" d="M138 65 H161" marker-end="url(#jj-ah)" />
      <path class="l" d="M282 65 H305" marker-end="url(#jj-ah)" />
      <path class="l" d="M426 65 H449" marker-end="url(#jj-ah)" />
      <path class="l" d="M570 65 H593" marker-end="url(#jj-ah)" />

      <path class="l l-thin" d="M20 100 V108 H426 V100" />
      <text class="t-xs t-muted" x="223" y="122">Derleme zamanı: geliştiricinin makinesi</text>
      <path class="l l-thin" d="M452 100 V108 H714 V100" />
      <text class="t-xs t-muted" x="583" y="122">Çalışma zamanı: kullanıcının makinesi</text>

      <text class="t-lg t-start" x="20" y="168">JavaScript</text>

      <path class="l-danger l-dash" d="M500 186 C 500 160, 380 160, 380 184" marker-end="url(#jj-ah-danger)" />
      <text class="t-xs t-danger" x="440" y="150">deoptimizasyon</text>

      <rect class="n-info" x="20" y="186" width="118" height="50" rx="6" />
      <text class="t-sm t-b t-on-info" x="79" y="204">.js</text>
      <text class="t-xs t-on-info" x="79" y="222">kaynak kod</text>

      <rect class="n" x="164" y="186" width="118" height="50" rx="6" />
      <text class="t-sm t-b" x="223" y="204">Parser</text>
      <text class="t-xs t-muted" x="223" y="222">yapıyı çözümler</text>

      <rect class="n" x="308" y="186" width="118" height="50" rx="6" />
      <text class="t-sm t-b" x="367" y="204">Bytecode</text>
      <text class="t-xs t-muted" x="367" y="222">motorun ara kodu</text>

      <rect class="n-accent" x="452" y="186" width="118" height="50" rx="6" />
      <text class="t-sm t-b t-on-accent" x="511" y="204">Yorumlayıcı/JIT</text>
      <text class="t-xs t-on-accent" x="511" y="222">Ignition, TurboFan</text>

      <rect class="n-tip" x="596" y="186" width="118" height="50" rx="6" />
      <text class="t-sm t-b t-on-tip" x="655" y="204">Makine kodu</text>
      <text class="t-xs t-on-tip" x="655" y="222">CPU çalıştırır</text>

      <path class="l" d="M138 211 H161" marker-end="url(#jj-ah)" />
      <path class="l" d="M282 211 H305" marker-end="url(#jj-ah)" />
      <path class="l" d="M426 211 H449" marker-end="url(#jj-ah)" />
      <path class="l" d="M570 211 H593" marker-end="url(#jj-ah)" />

      <path class="l l-thin" d="M20 246 V254 H714 V246" />
      <text class="t-xs t-muted" x="367" y="268">Hepsi çalışma zamanında, motorun içinde: kaynak kod doğrudan dağıtılır</text>
    </svg>
  </DiagramFrame>
</template>
