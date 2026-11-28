<template>
  <DiagramFrame caption="Örneksiz prompt yetmediğinde hatanın türüne göre sonraki adım. Önce hataları sınıflandırın, sonra yalnızca o hatayı hedefleyen değişikliği yapın. Her değişiklikten sonra aynı değerlendirme kümesiyle yeniden ölçün. En sağdaki adımlar daha pahalıdır; soldakiler denenmeden onlara geçmeyin.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="pec8-title pec8-desc">
      <title id="pec8-title">Örneksiz prompt'tan sonraki adımı seçmek</title>
      <desc id="pec8-desc">Solda "Değerlendirme kümesindeki hatalar" kutusu. Ondan sağa beş ok çıkar, her biri bir hata türünü bir çözüme bağlar: biçim tutarsız ise tek örnek ya da yapılandırılmış çıktı; sınır durumlar karışıyor ise az örnekli prompt; çok adımlı hesap yanlış ise düşünce zinciri; bilgi eksik ise bağlam ekleme ya da RAG; hepsi denendi ve yetmedi ise ince ayar.</desc>
      <defs>
        <marker id="pec8-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="130" width="150" height="70" rx="6" />
      <text class="t-sm t-b" x="95" y="152">Değerlendirme</text>
      <text class="t-sm t-b" x="95" y="170">kümesindeki</text>
      <text class="t-sm t-b" x="95" y="188">hatalar</text>

      <path class="l" d="M170 150 L230 46" marker-end="url(#pec8-ah)" />
      <path class="l" d="M170 158 L230 106" marker-end="url(#pec8-ah)" />
      <path class="l" d="M170 165 H230" marker-end="url(#pec8-ah)" />
      <path class="l" d="M170 172 L230 224" marker-end="url(#pec8-ah)" />
      <path class="l" d="M170 180 L230 284" marker-end="url(#pec8-ah)" />

      <rect class="n-warn" x="234" y="26" width="200" height="40" rx="6" />
      <text class="t-sm t-on-warn" x="334" y="46">Biçim tutarsız</text>
      <rect class="n-warn" x="234" y="86" width="200" height="40" rx="6" />
      <text class="t-sm t-on-warn" x="334" y="106">Sınır durumlar karışıyor</text>
      <rect class="n-warn" x="234" y="145" width="200" height="40" rx="6" />
      <text class="t-sm t-on-warn" x="334" y="165">Çok adımlı hesap yanlış</text>
      <rect class="n-warn" x="234" y="204" width="200" height="40" rx="6" />
      <text class="t-sm t-on-warn" x="334" y="224">Gereken bilgi prompt'ta yok</text>
      <rect class="n-warn" x="234" y="264" width="200" height="40" rx="6" />
      <text class="t-sm t-on-warn" x="334" y="284">Hepsi denendi, yetmedi</text>

      <path class="l" d="M434 46 H470" marker-end="url(#pec8-ah)" />
      <path class="l" d="M434 106 H470" marker-end="url(#pec8-ah)" />
      <path class="l" d="M434 165 H470" marker-end="url(#pec8-ah)" />
      <path class="l" d="M434 224 H470" marker-end="url(#pec8-ah)" />
      <path class="l" d="M434 284 H470" marker-end="url(#pec8-ah)" />

      <rect class="n-tip" x="474" y="26" width="226" height="40" rx="6" />
      <text class="t-sm t-on-tip" x="587" y="46">Tek örnek, yapılandırılmış çıktı</text>
      <rect class="n-tip" x="474" y="86" width="226" height="40" rx="6" />
      <text class="t-sm t-on-tip" x="587" y="106">Az örnekli prompt</text>
      <rect class="n-tip" x="474" y="145" width="226" height="40" rx="6" />
      <text class="t-sm t-on-tip" x="587" y="165">Düşünce zinciri</text>
      <rect class="n-tip" x="474" y="204" width="226" height="40" rx="6" />
      <text class="t-sm t-on-tip" x="587" y="224">Bağlam ekle, RAG</text>
      <rect class="n-danger" x="474" y="264" width="226" height="40" rx="6" />
      <text class="t-sm t-on-danger" x="587" y="284">İnce ayar</text>
    </svg>
  </DiagramFrame>
</template>
