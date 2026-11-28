<template>
  <DiagramFrame caption="XML etiketleriyle bölünmüş bir prompt ve ondan beklenen etiketli cevap. Talimatlar, belgeler ve soru ayrı etiketlerdedir; her belge kendi numarası ve kaynağıyla iç içe bir etiketin içindedir. Model cevabı da etiketlere yazar ve program her etiketin içini ayrı ayrı okur.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="pee7-title pee7-desc">
      <title id="pee7-title">XML etiketli prompt ve etiketli cevap</title>
      <desc id="pee7-desc">Solda büyük bir prompt kutusu vardır. İçinde yukarıdan aşağı talimatlar etiketi, iki belge etiketini içeren belgeler etiketi ve soru etiketi yer alır. Sağa giden bir ok model cevabına ulaşır. Cevap kutusunda düşünce, cevap ve kaynak etiketleri vardır. Altta programın cevap ve kaynak etiketlerini okuduğu yazar.</desc>
      <defs>
        <marker id="pee7-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-lg" x="200" y="20">Prompt</text>
      <text class="t-lg" x="570" y="20">Model cevabı</text>

      <rect class="n-plain" x="20" y="36" width="360" height="268" rx="8" />

      <rect class="n" x="36" y="50" width="328" height="42" rx="6" />
      <text class="t-xs t-mono t-start" x="48" y="71">&lt;talimatlar&gt; ... &lt;/talimatlar&gt;</text>

      <rect class="n-ghost" x="36" y="102" width="328" height="142" rx="6" />
      <text class="t-xs t-mono t-start" x="48" y="118">&lt;belgeler&gt;</text>
      <rect class="n-warn" x="52" y="130" width="296" height="44" rx="6" />
      <text class="t-xs t-mono t-start t-on-warn" x="62" y="146">&lt;belge index="1" kaynak="iade.txt"&gt;</text>
      <text class="t-xs t-start t-on-warn" x="62" y="164">veri: kaçış uygulanmış metin</text>
      <rect class="n-warn" x="52" y="180" width="296" height="44" rx="6" />
      <text class="t-xs t-mono t-start t-on-warn" x="62" y="196">&lt;belge index="2" kaynak="yorum.txt"&gt;</text>
      <text class="t-xs t-start t-on-warn" x="62" y="214">veri: kaçış uygulanmış metin</text>
      <text class="t-xs t-mono t-start" x="48" y="236">&lt;/belgeler&gt;</text>

      <rect class="n-accent" x="36" y="254" width="328" height="38" rx="6" />
      <text class="t-xs t-mono t-start t-on-accent" x="48" y="273">&lt;soru&gt;İade süresi kaç gün?&lt;/soru&gt;</text>

      <path class="l" d="M380 170 H436" marker-end="url(#pee7-ah)" />

      <rect class="n-plain" x="440" y="36" width="260" height="196" rx="8" />
      <rect class="n" x="456" y="50" width="228" height="42" rx="6" />
      <text class="t-xs t-mono" x="570" y="71">&lt;dusunce&gt;...&lt;/dusunce&gt;</text>
      <rect class="n-tip" x="456" y="104" width="228" height="56" rx="6" />
      <text class="t-xs t-mono t-on-tip" x="570" y="122">&lt;cevap&gt;</text>
      <text class="t-xs t-on-tip" x="570" y="142">İade süresi 14 gündür.</text>
      <rect class="n-tip" x="456" y="172" width="228" height="42" rx="6" />
      <text class="t-xs t-mono t-on-tip" x="570" y="193">&lt;kaynak&gt;1&lt;/kaynak&gt;</text>

      <text class="t-sm" x="570" y="258">Program yalnızca</text>
      <text class="t-sm t-mono" x="570" y="278">cevap ve kaynak</text>
      <text class="t-sm" x="570" y="298">etiketlerini okur</text>
    </svg>
  </DiagramFrame>
</template>
