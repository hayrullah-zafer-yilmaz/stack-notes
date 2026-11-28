<template>
  <DiagramFrame caption="LanceDB'de her yazma işlemi tabloya yeni bir sürüm ekler. Her sürüm o anda geçerli olan veri dosyası gruplarını (fragment) listeler; eski fragment'lar yerinde kaldığı için checkout ile eski bir sürüm okunabilir. optimize() gibi bakım işlemleri de sürüm sayısını artırır ve saklama ayarına göre eski sürümleri budayabilir. lancedb 0.41.0 ile yaptığımız denemede optimize() sürümü 2'den 4'e çıkardı ve iki fragment'ı tek fragment'ta birleştirdi.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="vci12-title vci12-desc">
      <title id="vci12-title">LanceDB tablo sürümleri ve fragment'lar</title>
      <desc id="vci12-desc">Üstte üç sürüm kutusu: sürüm 1 create_table, sürüm 2 add, sürüm 4 optimize. Altta fragment'lar: fragment 0 dört satır, fragment 1 bir satır, fragment 2 beş satır. Sürüm 1 fragment 0'ı, sürüm 2 fragment 0 ve 1'i, sürüm 4 fragment 2'yi gösterir. Solda checkout(1) yapan bir okuyucu sürüm 1'e bağlıdır.</desc>
      <defs>
        <marker id="vci12-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="vci12-aha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="20" y="30" width="120" height="50" rx="6" />
      <text class="t-xs t-mono t-on-accent" x="80" y="48">checkout(1)</text>
      <text class="t-xs t-on-accent" x="80" y="66">eski sürümü oku</text>
      <path class="l-accent" d="M140 55 H186" marker-end="url(#vci12-aha)" />

      <rect class="n-info" x="190" y="24" width="150" height="62" rx="6" />
      <text class="t-sm t-b t-on-info" x="265" y="44">Sürüm 1</text>
      <text class="t-xs t-mono t-on-info" x="265" y="66">create_table</text>
      <rect class="n-info" x="370" y="24" width="150" height="62" rx="6" />
      <text class="t-sm t-b t-on-info" x="445" y="44">Sürüm 2</text>
      <text class="t-xs t-mono t-on-info" x="445" y="66">add</text>
      <rect class="n-info" x="550" y="24" width="150" height="62" rx="6" />
      <text class="t-sm t-b t-on-info" x="625" y="44">Sürüm 4</text>
      <text class="t-xs t-mono t-on-info" x="625" y="66">optimize()</text>

      <rect class="n" x="190" y="170" width="150" height="56" rx="6" />
      <text class="t-sm t-b" x="265" y="190">fragment 0</text>
      <text class="t-xs" x="265" y="210">satır 1–4</text>
      <rect class="n" x="370" y="170" width="150" height="56" rx="6" />
      <text class="t-sm t-b" x="445" y="190">fragment 1</text>
      <text class="t-xs" x="445" y="210">satır 5</text>
      <rect class="n-tip" x="550" y="170" width="150" height="56" rx="6" />
      <text class="t-sm t-b t-on-tip" x="625" y="190">fragment 2</text>
      <text class="t-xs t-on-tip" x="625" y="210">satır 1–5, birleşik</text>

      <path class="l" d="M265 86 V166" marker-end="url(#vci12-ah)" />
      <path class="l" d="M420 86 V120 H290 V166" marker-end="url(#vci12-ah)" />
      <path class="l" d="M445 86 V166" marker-end="url(#vci12-ah)" />
      <path class="l" d="M625 86 V166" marker-end="url(#vci12-ah)" />
      <text class="t-xs t-muted" x="445" y="250">eski fragment'lar, budanana kadar eski sürümler için yerinde kalır</text>
    </svg>
  </DiagramFrame>
</template>
