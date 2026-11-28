<template>
  <DiagramFrame caption="Biçimsellik basamakları. Soldaki yapılar yalnızca terimleri ve aralarındaki gevşek bağları tutar; sağa doğru her basamak daha kesin anlam ve daha fazla otomatik çıkarım getirir. “Ontoloji” sözcüğü dar anlamda en sağdaki basamak için, geniş anlamda bu yelpazenin tamamı için kullanılır.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="yzc8-title yzc8-desc">
      <title id="yzc8-title">Terim listesinden biçimsel ontolojiye</title>
      <desc id="yzc8-desc">Soldan sağa yükselen beş basamak: terim listesi, tezaurus, taksonomi, RDFS şeması ve OWL ontolojisi. Her basamakta ne tuttuğu ve bir örnek yazılıdır. Üstteki ok biçimselliğin ve çıkarım gücünün sağa doğru arttığını gösterir.</desc>
      <defs>
        <marker id="yzc8-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-accent" x="360" y="18">biçimsellik ve otomatik çıkarım gücü artar</text>
      <path class="l-accent" d="M20 38 H696" marker-end="url(#yzc8-ah-accent)" />

      <rect class="n" x="20" y="170" width="128" height="80" rx="6" />
      <text class="t-b" x="84" y="190">Terim listesi</text>
      <text class="t-xs t-muted" x="84" y="210">yalnızca adlar</text>
      <text class="t-xs t-muted" x="84" y="236">örn. etiketler</text>

      <rect class="n" x="158" y="150" width="128" height="100" rx="6" />
      <text class="t-b" x="222" y="170">Tezaurus</text>
      <text class="t-xs t-muted" x="222" y="190">eş ve yakın</text>
      <text class="t-xs t-muted" x="222" y="204">anlamlı terimler</text>
      <text class="t-xs t-muted" x="222" y="236">örn. WordNet</text>

      <rect class="n-info" x="296" y="130" width="128" height="120" rx="6" />
      <text class="t-b t-on-info" x="360" y="150">Taksonomi</text>
      <text class="t-xs t-on-info" x="360" y="170">sınıf ağacı:</text>
      <text class="t-xs t-on-info" x="360" y="184">“bir türüdür”</text>
      <text class="t-xs t-on-info" x="360" y="236">örn. Linnaeus</text>

      <rect class="n-info" x="434" y="110" width="128" height="140" rx="6" />
      <text class="t-b t-on-info" x="498" y="130">RDFS şeması</text>
      <text class="t-xs t-on-info" x="498" y="150">sınıf, özellik,</text>
      <text class="t-xs t-on-info" x="498" y="164">tanım ve değer</text>
      <text class="t-xs t-on-info" x="498" y="178">kümesi</text>
      <text class="t-xs t-on-info" x="498" y="236">örn. schema.org</text>

      <rect class="n-accent" x="572" y="90" width="128" height="160" rx="6" />
      <text class="t-b t-on-accent" x="636" y="110">Ontoloji</text>
      <text class="t-b t-on-accent" x="636" y="128">(OWL)</text>
      <text class="t-xs t-on-accent" x="636" y="148">ayrıklık, sayı</text>
      <text class="t-xs t-on-accent" x="636" y="162">kısıtları ve</text>
      <text class="t-xs t-on-accent" x="636" y="176">mantık tanımları</text>
      <text class="t-xs t-on-accent" x="636" y="220">örn. Gene</text>
      <text class="t-xs t-on-accent" x="636" y="236">Ontology</text>
    </svg>
  </DiagramFrame>
</template>
