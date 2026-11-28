<template>
  <DiagramFrame caption="string bir object'tir, ama List&lt;string&gt; bir List&lt;object&gt; değildir: Dönüşüme izin verilseydi listeye sayı eklenebilirdi. Yalnızca okuma yapan IEnumerable&lt;T&gt; kovaryanttır ve dönüşüme izin verir. Diziler de kovaryanttır, ama yanlış türde bir yazmayı ancak çalışma anında yakalarlar.">
    <svg viewBox="0 0 720 236" role="img" aria-labelledby="c319c-title c319c-desc">
      <title id="c319c-title">Genel türlerde dönüşüm kuralları</title>
      <desc id="c319c-desc">Üç satır var. Birinci satırda List&lt;string&gt;'ten List&lt;object&gt;'e dönüşüm derlenmez. İkinci satırda List&lt;string&gt;'ten IEnumerable&lt;object&gt;'e dönüşüm derlenir. Üçüncü satırda string dizisinden object dizisine dönüşüm derlenir ama yanlış türde yazma çalışma anında hata verir.</desc>
      <defs>
        <marker id="c319c-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c319c-aht" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c319c-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="16" width="170" height="52" rx="6" />
      <text class="t-sm t-mono" x="105" y="47">List&lt;string&gt;</text>
      <path class="l-danger l-dash" d="M190 42 H286" marker-end="url(#c319c-ahd)" />
      <rect class="n" x="290" y="16" width="190" height="52" rx="6" />
      <text class="t-sm t-mono" x="385" y="47">List&lt;object&gt;</text>
      <rect class="n-danger" x="500" y="16" width="200" height="52" rx="6" />
      <text class="t-xs t-b t-on-danger" x="600" y="37">derlenmez: CS0029</text>
      <text class="t-xs t-on-danger" x="600" y="55">Add(42) listeyi bozardı</text>

      <rect class="n" x="20" y="92" width="170" height="52" rx="6" />
      <text class="t-sm t-mono" x="105" y="123">List&lt;string&gt;</text>
      <path class="l-tip" d="M190 118 H286" marker-end="url(#c319c-aht)" />
      <rect class="n" x="290" y="92" width="190" height="52" rx="6" />
      <text class="t-sm t-mono" x="385" y="123">IEnumerable&lt;object&gt;</text>
      <rect class="n-tip" x="500" y="92" width="200" height="52" rx="6" />
      <text class="t-xs t-b t-on-tip" x="600" y="113">derlenir</text>
      <text class="t-xs t-on-tip" x="600" y="131">yalnızca okur (out T)</text>

      <rect class="n" x="20" y="168" width="170" height="52" rx="6" />
      <text class="t-sm t-mono" x="105" y="199">string[]</text>
      <path class="l-warn" d="M190 194 H286" marker-end="url(#c319c-ahw)" />
      <rect class="n" x="290" y="168" width="190" height="52" rx="6" />
      <text class="t-sm t-mono" x="385" y="199">object[]</text>
      <rect class="n-warn" x="500" y="168" width="200" height="52" rx="6" />
      <text class="t-xs t-b t-on-warn" x="600" y="189">derlenir, ama dikkat</text>
      <text class="t-xs t-on-warn" x="600" y="207">yanlış yazma çalışırken patlar</text>
    </svg>
  </DiagramFrame>
</template>
