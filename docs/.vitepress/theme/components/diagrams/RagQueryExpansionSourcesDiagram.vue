<template>
  <DiagramFrame caption="Eklenen terimlerin üç kaynağı. Eş anlamlılar sözlüğü ucuz ve öngörülebilirdir; PRF ilk aramanın üst parçalarından terim alır; LLM soruyu cevaplıyormuş gibi bir sözde belge yazar. Üçünde de eklenen terimler özgün terimlerden düşük ağırlıkla tek bir sorguda birleşir ve BM25 bu sorguyla bir kez daha arar.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="r07j-title r07j-desc">
      <title id="r07j-title">Sorgu genişletmenin üç kaynağı ve ağırlıklı sorgu</title>
      <desc id="r07j-desc">Solda soru kutusu: Tatilimi ne zaman bildirmeliyim. Sorudan üç kutuya ok gidiyor: eş anlamlılar sözlüğü, tatil izin eşlemesiyle; PRF, ilk aramanın üst parçalarından terim seçerek; LLM, soruyu cevaplıyormuş gibi bir sözde belge yazarak. Üç kutudan genişletilmiş sorgu kutusuna ok gidiyor: özgün terimler ağırlık 1, eklenen terimler daha düşük ağırlık. Oradan BM25 kutusuna ok gidiyor.</desc>
      <defs>
        <marker id="r07j-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="15" y="90" width="150" height="80" rx="8" />
      <text class="t-xs t-muted" x="90" y="110">soru</text>
      <text class="t-xs" x="90" y="132">Tatilimi ne zaman</text>
      <text class="t-xs" x="90" y="150">bildirmeliyim?</text>

      <path class="l" d="M165 130 L196 50" marker-end="url(#r07j-ah)" />
      <path class="l" d="M165 130 H196" marker-end="url(#r07j-ah)" />
      <path class="l" d="M165 130 L196 210" marker-end="url(#r07j-ah)" />

      <rect class="n-info" x="200" y="20" width="230" height="60" rx="8" />
      <text class="t-xs t-b t-on-info" x="315" y="42">eş anlamlılar sözlüğü</text>
      <text class="t-xs t-mono t-on-info" x="315" y="62">tatil → izin</text>

      <rect class="n-info" x="200" y="100" width="230" height="60" rx="8" />
      <text class="t-xs t-b t-on-info" x="315" y="122">PRF: ilk arama</text>
      <text class="t-xs t-on-info" x="315" y="142">üst parçalardan terim seç</text>

      <rect class="n-accent" x="200" y="180" width="230" height="60" rx="8" />
      <text class="t-xs t-b t-on-accent" x="315" y="202">LLM: sözde belge</text>
      <text class="t-xs t-on-accent" x="315" y="222">soruyu cevaplıyormuş gibi yaz</text>

      <path class="l" d="M430 50 L466 110" marker-end="url(#r07j-ah)" />
      <path class="l" d="M430 130 H466" marker-end="url(#r07j-ah)" />
      <path class="l" d="M430 210 L466 150" marker-end="url(#r07j-ah)" />

      <rect class="n-strong" x="470" y="80" width="150" height="100" rx="8" />
      <text class="t-sm t-b" x="545" y="104">genişletilmiş</text>
      <text class="t-sm t-b" x="545" y="122">sorgu</text>
      <text class="t-xs" x="545" y="144">özgün terimler: 1</text>
      <text class="t-xs t-muted" x="545" y="162">eklenenler: daha az</text>

      <path class="l" d="M620 130 H641" marker-end="url(#r07j-ah)" />
      <rect class="n-tip" x="645" y="105" width="60" height="50" rx="8" />
      <text class="t-sm t-b t-on-tip" x="675" y="130">BM25</text>
    </svg>
  </DiagramFrame>
</template>
