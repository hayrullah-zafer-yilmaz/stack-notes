<template>
  <DiagramFrame caption="LightRAG'in indeksi (Guo ve arkadaşları, 2024). Bir LLM her parçadan varlıkları ve ilişkileri çıkarır (R), sonra her düğüm ve kenar için bir anahtar-değer profili yazar (P). Varlıkların anahtarı adlarıdır; ilişkilerin anahtarları, ilişkinin dokunduğu genel temaları da içerebilir. Farklı parçalardan gelen aynı varlıklar ve ilişkiler birleştirilir (D). Sonuç bir graf deposu, iki vektör deposu ve özgün parçalardır. Yeni bir belge aynı adımlardan geçer ve grafa birleşimle eklenir; GraphRAG'deki topluluk özetleri yoktur.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="r10o-title r10o-desc">
      <title id="r10o-title">LightRAG indeksi: çıkarma, profilleme, tekilleştirme ve depolar</title>
      <desc id="r10o-desc">Soldan sağa dört kutu: parçalar; çıkarma, LLM ile varlık ve ilişki; profilleme, LLM ile anahtar ve değer; tekilleştirme, aynı adları birleştirme. Tekilleştirme kutusundan sağdaki üç depoya ok gider: graf deposu, varlık vektörleri ve ilişki vektörleri. Parçalar kutusundan alttaki parça deposuna ayrı bir ok gider. Altta, yeni belgenin aynı adımlardan geçip birleşimle eklendiği yazılıdır.</desc>
      <defs>
        <marker id="r10o-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="8" y="92" width="96" height="70" rx="8" />
      <text class="t-sm t-b" x="56" y="122">Parçalar</text>
      <text class="t-xs t-muted" x="56" y="142">metin</text>
      <path class="l" d="M104 127 H122" marker-end="url(#r10o-ah)" />

      <text class="t-xs t-b t-warn" x="179" y="84">LLM</text>
      <rect class="n-warn" x="124" y="92" width="110" height="70" rx="8" />
      <text class="t-sm t-b t-on-warn" x="179" y="118">Çıkarma (R)</text>
      <text class="t-xs t-on-warn" x="179" y="138">varlık, ilişki</text>
      <path class="l" d="M234 127 H252" marker-end="url(#r10o-ah)" />

      <text class="t-xs t-b t-warn" x="314" y="84">LLM</text>
      <rect class="n-warn" x="254" y="92" width="120" height="70" rx="8" />
      <text class="t-sm t-b t-on-warn" x="314" y="118">Profilleme (P)</text>
      <text class="t-xs t-on-warn" x="314" y="138">anahtar → değer</text>
      <path class="l" d="M374 127 H392" marker-end="url(#r10o-ah)" />

      <rect class="n-info" x="394" y="92" width="110" height="70" rx="8" />
      <text class="t-sm t-b t-on-info" x="449" y="118">Tekilleştirme</text>
      <text class="t-xs t-on-info" x="449" y="138">(D) aynı adlar</text>

      <path class="l" d="M504 120 L528 43" marker-end="url(#r10o-ah)" />
      <path class="l" d="M504 124 L528 99" marker-end="url(#r10o-ah)" />
      <path class="l" d="M504 132 L528 155" marker-end="url(#r10o-ah)" />
      <path class="l" d="M56 162 V211 H528" marker-end="url(#r10o-ah)" />

      <rect class="n-accent" x="530" y="20" width="182" height="46" rx="8" />
      <text class="t-sm t-b t-on-accent" x="621" y="38">Graf deposu</text>
      <text class="t-xs t-on-accent" x="621" y="55">düğüm ve kenar profilleri</text>
      <rect class="n-tip" x="530" y="76" width="182" height="46" rx="8" />
      <text class="t-sm t-b t-on-tip" x="621" y="94">Varlık vektörleri</text>
      <text class="t-xs t-on-tip" x="621" y="111">anahtar: varlık adı</text>
      <rect class="n-tip" x="530" y="132" width="182" height="46" rx="8" />
      <text class="t-sm t-b t-on-tip" x="621" y="150">İlişki vektörleri</text>
      <text class="t-xs t-on-tip" x="621" y="167">anahtar: genel temalar</text>
      <rect class="n" x="530" y="188" width="182" height="46" rx="8" />
      <text class="t-sm t-b" x="621" y="206">Parça deposu</text>
      <text class="t-xs t-muted" x="621" y="223">özgün metin</text>

      <text class="t-xs t-muted" x="360" y="258">Yeni belge aynı adımlardan geçer; düğüm ve kenar kümeleri birleşimle (∪) eklenir.</text>
      <text class="t-xs t-muted" x="360" y="276">Topluluk tespiti ve topluluk özetleri yoktur; eski parçalar yeniden işlenmez.</text>
    </svg>
  </DiagramFrame>
</template>
