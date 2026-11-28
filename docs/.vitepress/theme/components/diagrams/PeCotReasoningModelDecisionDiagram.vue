<template>
  <DiagramFrame caption="Düşünce zinciri istemeden önce sorulacak iki soru. Görev tek adımlıksa CoT yalnızca gecikme ve maliyet ekler. Görev çok adımlıysa ve model düşünme özelliği açık bir akıl yürüten modelse, OpenAI ve Anthropic belgeleri (Kasım 2026) adımları tarif etmek yerine hedefi ve kısıtları vermeyi önerir. Elle CoT, standart modeller ve düşünmenin kapalı olduğu durumlar içindir.">
    <svg viewBox="0 0 720 310" role="img" aria-labelledby="ped3-title ped3-desc">
      <title id="ped3-title">Düşünce zinciri ne zaman istenmeli?</title>
      <desc id="ped3-desc">Üstte soru kutusu: çok adımlı bir görev mi? Hayır ise doğrudan cevap iste. Evet ise ikinci soru: akıl yürüten model mi ve düşünme açık mı? Evet ise "adım adım düşün" yazma, hedef, kısıt ve biçim ver, düşünmeyi effort gibi bir ayarla yönet. Hayır ise CoT iste, adımları ve cevabı ayır, cevabı kodla doğrula.</desc>
      <defs>
        <marker id="ped3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="220" y="20" width="280" height="44" rx="6" />
      <text class="t-sm t-b" x="360" y="42">Görev çok adımlı mı?</text>

      <path class="l" d="M260 64 V84 H130 V108" marker-end="url(#ped3-ah)" />
      <text class="t-xs t-muted" x="190" y="76">hayır</text>
      <path class="l" d="M460 64 V84 H540 V104" marker-end="url(#ped3-ah)" />
      <text class="t-xs t-muted" x="500" y="76">evet</text>

      <rect class="n" x="20" y="112" width="220" height="72" rx="6" />
      <text class="t-sm t-b" x="130" y="134">Doğrudan cevap iste</text>
      <text class="t-xs t-muted" x="130" y="156">CoT gecikme ve maliyet ekler</text>

      <rect class="n-strong" x="380" y="108" width="320" height="44" rx="6" />
      <text class="t-sm t-b" x="540" y="130">Akıl yürüten model, düşünme açık mı?</text>

      <path class="l" d="M450 152 V176 H375 V202" marker-end="url(#ped3-ah)" />
      <text class="t-xs t-muted" x="412" y="168">evet</text>
      <path class="l" d="M630 152 V176 H605 V202" marker-end="url(#ped3-ah)" />
      <text class="t-xs t-muted" x="640" y="168">hayır</text>

      <rect class="n-tip" x="260" y="206" width="230" height="90" rx="6" />
      <text class="t-sm t-b t-on-tip" x="375" y="226">Hedef ve kısıtları ver</text>
      <text class="t-xs t-on-tip" x="375" y="248">"adım adım düşün" yazma</text>
      <text class="t-xs t-on-tip" x="375" y="266">başarı ölçütünü ve biçimi söyle</text>
      <text class="t-xs t-on-tip" x="375" y="284">düşünmeyi effort ile ayarla</text>

      <rect class="n-accent" x="510" y="206" width="190" height="90" rx="6" />
      <text class="t-sm t-b t-on-accent" x="605" y="226">CoT iste</text>
      <text class="t-xs t-on-accent" x="605" y="248">adımlar önce, cevap sonra</text>
      <text class="t-xs t-on-accent" x="605" y="266">cevap ayrı bölümde</text>
      <text class="t-xs t-on-accent" x="605" y="284">cevabı kodla doğrula</text>
    </svg>
  </DiagramFrame>
</template>
