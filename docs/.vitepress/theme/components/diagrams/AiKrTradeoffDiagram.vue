<template>
  <DiagramFrame caption="İfade gücü ile çıkarım kolaylığı arasındaki denge. Soldan sağa gidildikçe dil daha çok şey söyleyebilir; ama aynı oranda çıkarım yavaşlar ve en sağda bazı soruların yanıtı hiç bulunamayabilir. OWL 2'nin profilleri (EL, QL, RL) bu yüzden bilerek ifade gücünden vazgeçer.">
    <svg viewBox="0 0 720 220" role="img" aria-labelledby="yzc2-title yzc2-desc">
      <title id="yzc2-title">İfade gücü ve çıkarım verimliliği dengesi</title>
      <desc id="yzc2-desc">Soldan sağa beş kutu: veritabanı tablosu, RDF üçlüleri, RDFS ve OWL 2 EL, OWL 2 DL, birinci derece mantık. Üstteki ok ifade gücünün sağa doğru arttığını, alttaki ok çıkarımın sağa doğru zorlaştığını gösterir.</desc>
      <defs>
        <marker id="yzc2-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzc2-ah-warn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-accent" x="360" y="20">ifade gücü artar: dil daha çok şey söyleyebilir</text>
      <path class="l-accent" d="M20 38 H696" marker-end="url(#yzc2-ah-accent)" />

      <rect class="n-tip" x="20" y="58" width="132" height="100" rx="6" />
      <text class="t-b t-on-tip" x="86" y="78">Veritabanı</text>
      <text class="t-b t-on-tip" x="86" y="96">tablosu</text>
      <text class="t-xs t-on-tip" x="86" y="122">kayıtlı olgular</text>
      <text class="t-xs t-on-tip" x="86" y="138">hızlı sorgu</text>

      <rect class="n-tip" x="157" y="58" width="132" height="100" rx="6" />
      <text class="t-b t-on-tip" x="223" y="78">RDF</text>
      <text class="t-b t-on-tip" x="223" y="96">üçlüleri</text>
      <text class="t-xs t-on-tip" x="223" y="122">varlık ve ilişki</text>
      <text class="t-xs t-on-tip" x="223" y="138">basit eşleme</text>

      <rect class="n-info" x="294" y="58" width="132" height="100" rx="6" />
      <text class="t-b t-on-info" x="360" y="78">RDFS,</text>
      <text class="t-b t-on-info" x="360" y="96">OWL 2 EL</text>
      <text class="t-xs t-on-info" x="360" y="122">sınıf hiyerarşisi</text>
      <text class="t-xs t-on-info" x="360" y="138">polinom zaman</text>

      <rect class="n-info" x="431" y="58" width="132" height="100" rx="6" />
      <text class="t-b t-on-info" x="497" y="87">OWL 2 DL</text>
      <text class="t-xs t-on-info" x="497" y="122">zengin kısıtlar</text>
      <text class="t-xs t-on-info" x="497" y="138">karar verilebilir</text>

      <rect class="n-warn" x="568" y="58" width="132" height="100" rx="6" />
      <text class="t-b t-on-warn" x="634" y="78">Birinci</text>
      <text class="t-b t-on-warn" x="634" y="96">derece mantık</text>
      <text class="t-xs t-on-warn" x="634" y="122">her şey yazılır</text>
      <text class="t-xs t-on-warn" x="634" y="138">karar verilemez</text>

      <path class="l-warn" d="M20 180 H696" marker-end="url(#yzc2-ah-warn)" />
      <text class="t-sm t-warn" x="360" y="202">çıkarım zorlaşır: daha yavaş, en sonda yanıt garantisi yok</text>
    </svg>
  </DiagramFrame>
</template>
