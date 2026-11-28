<template>
  <DiagramFrame caption="Artımlı indekslemede her belge için sorulan sorular. Ucuz sorular önce gelir: değiştirilme zamanı aynıysa dosya okunmaz bile. Zaman değişmiş ama parmak izi aynıysa yine gömme yapılmaz. Ancak parmak izi değişmişse parçalar tek tek karşılaştırılır ve yalnızca yeni kimlikli parçalar gömülür. Kaynaktan kalkmış belgeler ise yalnızca kaynağın tam listesiyle bulunabilir.">
    <svg viewBox="0 0 720 370" role="img" aria-labelledby="r06i-title r06i-desc">
      <title id="r06i-title">Artımlı indekslemede bir belge için karar akışı</title>
      <desc id="r06i-desc">Solda yukarıdan aşağı dört soru: defterde var mı, değiştirilme zamanı aynı mı, parmak izi aynı mı ve son olarak parça düzeyinde karşılaştırma. Defterde yoksa belge yeni olarak parçalanır, gömülür ve yazılır. Zaman aynıysa belge okunmadan atlanır. Parmak izi aynıysa atlanır ve yalnızca yeni zaman deftere yazılır. Parça düzeyinde aynı kimlikli parçaların yalnızca üst verisi güncellenir, yeni kimlikliler gömülüp yazılır, kaybolan kimlikler silinir. En altta: tur sonunda, yalnızca tam listeyle, defterde olup kaynakta olmayan belgelerin bütün parçaları silinir.</desc>
      <defs>
        <marker id="r06i-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="40" y="16" width="220" height="36" rx="6" />
      <text class="t-sm t-b" x="150" y="34">kaynaktaki her belge</text>
      <path class="l" d="M150 52 V74" marker-end="url(#r06i-ah)" />

      <rect class="n-info" x="40" y="76" width="220" height="36" rx="6" />
      <text class="t-sm t-on-info" x="150" y="94">defterde var mı?</text>
      <path class="l" d="M260 94 H318" marker-end="url(#r06i-ah)" />
      <text class="t-xs t-muted" x="289" y="86">hayır</text>
      <rect class="n-warn" x="320" y="76" width="380" height="36" rx="6" />
      <text class="t-xs t-on-warn" x="510" y="94">yeni belge: parçala, bütün parçaları göm ve yaz, deftere ekle</text>
      <path class="l" d="M150 112 V134" marker-end="url(#r06i-ah)" />
      <text class="t-xs t-muted t-start" x="158" y="124">evet</text>

      <rect class="n-info" x="40" y="136" width="220" height="36" rx="6" />
      <text class="t-sm t-on-info" x="150" y="154">değiştirilme zamanı aynı mı?</text>
      <path class="l" d="M260 154 H318" marker-end="url(#r06i-ah)" />
      <text class="t-xs t-muted" x="289" y="146">evet</text>
      <rect class="n-tip" x="320" y="136" width="380" height="36" rx="6" />
      <text class="t-xs t-on-tip" x="510" y="154">atla: dosya okunmaz bile</text>
      <path class="l" d="M150 172 V194" marker-end="url(#r06i-ah)" />
      <text class="t-xs t-muted t-start" x="158" y="184">hayır</text>

      <rect class="n-info" x="40" y="196" width="220" height="36" rx="6" />
      <text class="t-sm t-on-info" x="150" y="214">parmak izi aynı mı?</text>
      <path class="l" d="M260 214 H318" marker-end="url(#r06i-ah)" />
      <text class="t-xs t-muted" x="289" y="206">evet</text>
      <rect class="n-tip" x="320" y="196" width="380" height="36" rx="6" />
      <text class="t-xs t-on-tip" x="510" y="214">atla: gömme yok, yalnızca yeni zamanı deftere yaz</text>
      <path class="l" d="M150 232 V254" marker-end="url(#r06i-ah)" />
      <text class="t-xs t-muted t-start" x="158" y="244">hayır</text>

      <rect class="n-accent" x="40" y="256" width="220" height="36" rx="6" />
      <text class="t-sm t-on-accent" x="150" y="274">parçaları kimlikle karşılaştır</text>
      <path class="l" d="M260 274 H318" marker-end="url(#r06i-ah)" />
      <rect class="n-tip" x="320" y="256" width="122" height="36" rx="6" />
      <text class="t-xs t-on-tip" x="381" y="268">aynı kimlik</text>
      <text class="t-xs t-on-tip" x="381" y="283">yalnız üst veri</text>
      <rect class="n-warn" x="449" y="256" width="122" height="36" rx="6" />
      <text class="t-xs t-on-warn" x="510" y="268">yeni kimlik</text>
      <text class="t-xs t-on-warn" x="510" y="283">göm ve yaz</text>
      <rect class="n-danger" x="578" y="256" width="122" height="36" rx="6" />
      <text class="t-xs t-on-danger" x="639" y="268">kaybolan kimlik</text>
      <text class="t-xs t-on-danger" x="639" y="283">sil</text>

      <path class="l l-thin l-dash" d="M40 304 H700" />
      <rect class="n-danger" x="40" y="316" width="660" height="36" rx="6" />
      <text class="t-xs t-on-danger" x="370" y="334">tur sonunda, yalnızca tam listeyle: defterde olup kaynakta olmayan belgenin bütün parçalarını sil</text>
    </svg>
  </DiagramFrame>
</template>
