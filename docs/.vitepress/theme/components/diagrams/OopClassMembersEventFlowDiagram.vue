<template>
  <DiagramFrame caption="Raf sınıfının Doldu olayı. Aboneler += ile listeye eklenir. Ekle metodu rafın dolduğunu görünce olayı tetikler ve listedeki her abone eklendiği sırayla çağrılır. event sözcüğü, olayı tetikleme ve listeyi silme yetkisini yalnızca Raf'a bırakır; dışarıdaki kodun Invoke denemesi CS0070 hatası verir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="c303c-title c303c-desc">
      <title id="c303c-title">Bir olayın yayıncısı, abone listesi ve aboneleri</title>
      <desc id="c303c-desc">Solda Raf yayıncı kutusu. İçinde yukarıdan aşağı: Ekle metodu, Doldu?.Invoke çağrısı ve iki aboneli Doldu listesi. Listeden sağdaki iki abone kutusuna, görevli ve ekran, birinci ve ikinci çağrı okları gidiyor. Sağ üstte dış kodun Doldu?.Invoke denemesi kırmızı bir kutuda, CS0070 hatasıyla gösteriliyor.</desc>
      <defs>
        <marker id="c303c-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c303c-ahd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="20" width="330" height="262" rx="10" />
      <text class="t-sm t-b t-start" x="36" y="40">raf: Raf (yayıncı)</text>

      <rect class="n" x="40" y="56" width="290" height="44" rx="6" />
      <text class="t-sm t-mono" x="185" y="72">Ekle("Nutuk")</text>
      <text class="t-xs t-muted" x="185" y="90">kitap sayısı kapasiteye ulaştı</text>

      <path class="l" d="M185 100 V118" marker-end="url(#c303c-ah)" />

      <rect class="n-accent" x="40" y="120" width="290" height="36" rx="6" />
      <text class="t-sm t-mono t-b t-on-accent" x="185" y="138">Doldu?.Invoke(this, kitap)</text>

      <path class="l" d="M185 156 V174" marker-end="url(#c303c-ah)" />

      <rect class="n-info" x="40" y="176" width="290" height="90" rx="6" />
      <text class="t-xs t-b t-on-info" x="185" y="194">Doldu: abone listesi</text>
      <text class="t-xs t-mono t-on-info t-start" x="56" y="220">1. gorevli</text>
      <text class="t-xs t-mono t-on-info t-start" x="56" y="246">2. (gonderen, kitap) =&gt; ...</text>

      <path class="l" d="M250 220 H416" marker-end="url(#c303c-ah)" />
      <path class="l" d="M290 246 V262 H416" marker-end="url(#c303c-ah)" />
      <text class="t-xs t-muted" x="370" y="212">1. çağrı</text>
      <text class="t-xs t-muted" x="370" y="254">2. çağrı</text>

      <rect class="n-tip" x="420" y="198" width="280" height="44" rx="6" />
      <text class="t-sm t-b t-on-tip" x="560" y="214">görevli</text>
      <text class="t-xs t-on-tip" x="560" y="232">"yeni raf getirin"</text>
      <rect class="n-tip" x="420" y="250" width="280" height="36" rx="6" />
      <text class="t-sm t-b t-on-tip" x="560" y="268">ekran: "Roman rafı dolu."</text>

      <text class="t-xs t-mono t-muted t-start" x="420" y="186">raf.Doldu += ... ile eklendiler</text>

      <rect class="n-danger" x="420" y="30" width="280" height="76" rx="6" />
      <text class="t-sm t-b t-on-danger" x="560" y="48">dış kod</text>
      <text class="t-xs t-mono t-on-danger" x="560" y="70">raf.Doldu?.Invoke(raf, "sahte")</text>
      <text class="t-xs t-mono t-on-danger" x="560" y="92">error CS0070</text>

      <path class="l l-danger l-dash" d="M420 90 L354 132" marker-end="url(#c303c-ahd)" />
    </svg>
  </DiagramFrame>
</template>
