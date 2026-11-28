<template>
  <DiagramFrame caption="SayacUret() iki kez çağrıldığında iki temsilci ve iki kapanış nesnesi oluşur. Her temsilcinin Target'ı kendi kapanış nesnesini gösterir; sayaç değeri o nesnenin sayi alanında durur. Method ise iki temsilcide de aynı derlenmiş koddur. Kapanış, verisi ve metodu olan sıradan bir nesnedir; adını derleyici verir.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="c416a-title c416a-desc">
      <title id="c416a-title">İki sayaç temsilcisi ve onların ayrı kapanış nesneleri</title>
      <desc id="c416a-desc">Solda birinci ve ikinci adlı iki Func&lt;int&gt; temsilcisi var. Her birinin Target satırından bir ok ortadaki ayrı bir kapanış nesnesine gider: üstteki nesnede sayi 3, alttakinde sayi 1'dir. İki temsilcinin Method satırından çıkan oklar birleşir ve sağdaki tek kod kutusuna, return ++sayi gövdeli derlenmiş metoda gider.</desc>
      <defs>
        <marker id="c416a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c416a-aha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-muted" x="116" y="16">temsilciler</text>
      <text class="t-xs t-muted" x="400" y="16">kapanış nesneleri</text>
      <text class="t-xs t-muted" x="632" y="16">kod</text>

      <rect class="n-info" x="16" y="30" width="200" height="84" rx="8" />
      <text class="t-sm t-mono t-b t-on-info" x="116" y="48">birinci: Func&lt;int&gt;</text>
      <text class="t-xs t-mono t-on-info t-start" x="32" y="72">Target</text>
      <text class="t-xs t-mono t-on-info t-start" x="32" y="96">Method</text>

      <rect class="n-info" x="16" y="146" width="200" height="84" rx="8" />
      <text class="t-sm t-mono t-b t-on-info" x="116" y="164">ikinci: Func&lt;int&gt;</text>
      <text class="t-xs t-mono t-on-info t-start" x="32" y="188">Method</text>
      <text class="t-xs t-mono t-on-info t-start" x="32" y="212">Target</text>

      <rect class="n-accent" x="300" y="30" width="200" height="84" rx="8" />
      <text class="t-xs t-mono t-b t-on-accent" x="400" y="50">&lt;&gt;c__DisplayClass0_0</text>
      <text class="t-sm t-mono t-on-accent" x="400" y="74">sayi = 3</text>
      <text class="t-xs t-on-accent" x="400" y="96">üç çağrıdan sonra</text>

      <rect class="n-accent" x="300" y="146" width="200" height="84" rx="8" />
      <text class="t-xs t-mono t-b t-on-accent" x="400" y="166">&lt;&gt;c__DisplayClass0_0</text>
      <text class="t-sm t-mono t-on-accent" x="400" y="190">sayi = 1</text>
      <text class="t-xs t-on-accent" x="400" y="212">bir çağrıdan sonra</text>

      <rect class="n-strong" x="560" y="95" width="144" height="70" rx="8" />
      <text class="t-xs t-mono t-b" x="632" y="116">return ++sayi;</text>
      <text class="t-xs t-muted" x="632" y="140">tek derlenmiş metot</text>

      <path class="l-accent" d="M216 72 H298" marker-end="url(#c416a-aha)" />
      <path class="l-accent" d="M216 212 H298" marker-end="url(#c416a-aha)" />
      <path class="l" d="M216 96 H260 V130 H558" marker-end="url(#c416a-ah)" />
      <path class="l" d="M216 188 H260 V130" />

      <text class="t-xs t-muted" x="360" y="254">Kod ortak, durum ayrı: her kapanış nesnesinin kendi sayi alanı var.</text>
    </svg>
  </DiagramFrame>
</template>
