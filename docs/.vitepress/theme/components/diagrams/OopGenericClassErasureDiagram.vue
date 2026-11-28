<template>
  <DiagramFrame caption="Aynı kaynak kod, iki farklı çalışma zamanı. .NET'te List&lt;string&gt; ve List&lt;int&gt; program çalışırken de iki ayrı türdür. Java'da derleyici tür argümanlarını siler; ArrayList&lt;String&gt; ve ArrayList&lt;Integer&gt; tek bir ArrayList sınıfına dönüşür ve okuma yerlerine dönüşüm kodu eklenir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="c319b-title c319b-desc">
      <title id="c319b-title">C# ve Java'da genel türlerin çalışma anındaki hali</title>
      <desc id="c319b-desc">Solda C# paneli: List&lt;string&gt; ve List&lt;int&gt; kaynak kodları ayrı oklarla iki ayrı çalışma anı türüne gidiyor. Sağda Java paneli: ArrayList&lt;String&gt; ve ArrayList&lt;Integer&gt; okları tek bir ArrayList sınıfında birleşiyor.</desc>
      <defs>
        <marker id="c319b-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c319b-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="20" y="10" width="330" height="280" rx="10" />
      <rect class="n-ghost" x="370" y="10" width="330" height="280" rx="10" />
      <text class="t-sm t-b" x="185" y="34">C# ve .NET</text>
      <text class="t-sm t-b" x="535" y="34">Java</text>

      <text class="t-xs t-muted t-start" x="32" y="58">kaynak kod</text>
      <text class="t-xs t-muted t-start" x="382" y="58">kaynak kod</text>

      <rect class="n" x="30" y="66" width="150" height="38" rx="6" />
      <text class="t-xs t-mono" x="105" y="89">List&lt;string&gt;</text>
      <rect class="n" x="190" y="66" width="150" height="38" rx="6" />
      <text class="t-xs t-mono" x="265" y="89">List&lt;int&gt;</text>

      <rect class="n" x="380" y="66" width="150" height="38" rx="6" />
      <text class="t-xs t-mono" x="455" y="89">ArrayList&lt;String&gt;</text>
      <rect class="n" x="540" y="66" width="150" height="38" rx="6" />
      <text class="t-xs t-mono" x="615" y="89">ArrayList&lt;Integer&gt;</text>

      <path class="l-tip" d="M105 104 V150" marker-end="url(#c319b-aht)" />
      <path class="l-tip" d="M265 104 V150" marker-end="url(#c319b-aht)" />
      <path class="l-warn" d="M455 104 L520 150" marker-end="url(#c319b-ahw)" />
      <path class="l-warn" d="M615 104 L550 150" marker-end="url(#c319b-ahw)" />

      <text class="t-xs t-muted t-start" x="32" y="130">çalışma anı</text>
      <text class="t-xs t-muted t-start" x="382" y="130">çalışma anı</text>

      <rect class="n-tip" x="30" y="154" width="150" height="44" rx="6" />
      <text class="t-xs t-mono t-on-tip" x="105" y="181">List`1[String]</text>
      <rect class="n-tip" x="190" y="154" width="150" height="44" rx="6" />
      <text class="t-xs t-mono t-on-tip" x="265" y="181">List`1[Int32]</text>

      <rect class="n-warn" x="420" y="154" width="230" height="44" rx="6" />
      <text class="t-xs t-mono t-on-warn" x="535" y="173">ArrayList</text>
      <text class="t-xs t-on-warn" x="535" y="190">tek sınıf, T yerine Object</text>

      <text class="t-xs" x="185" y="228">iki ayrı tür</text>
      <text class="t-xs" x="185" y="248">typeof(T) ve "is T" çalışır</text>
      <text class="t-xs" x="185" y="268">int kutulanmadan saklanır</text>

      <text class="t-xs" x="535" y="228">tür argümanları silinir</text>
      <text class="t-xs" x="535" y="248">getClass() ikisinde de aynı</text>
      <text class="t-xs" x="535" y="268">ArrayList&lt;int&gt; yazılamaz</text>
    </svg>
  </DiagramFrame>
</template>
