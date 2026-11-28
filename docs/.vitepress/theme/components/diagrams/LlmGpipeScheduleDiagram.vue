<template>
  <DiagramFrame caption="GPipe çizelgesi: dört aşama (GPU), dört mikro-batch. Her GPU önce bütün mikro-batch'lerin ileri geçişini, sonra geri geçişini yapar. Başta ve sonda kesikli kutularla gösterilen boşluklara kabarcık (bubble) denir; mikro-batch sayısı arttıkça kabarcığın payı küçülür.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="lmo9-title lmo9-desc">
      <title id="lmo9-title">GPipe ardışık düzen çizelgesi, 4 aşama ve 4 mikro-batch</title>
      <desc id="lmo9-desc">Dört satırlı ve on dört sütunlu bir tablo. Her satır bir GPU'dur. İleri geçişler F1'den F4'e çapraz olarak aşağı kayar, ardından geri geçişler B1'den B4'e ters yönde kayar. Ortadaki ve köşelerdeki boş hücreler kabarcıktır; toplam 56 hücrenin 24'ü boştur.</desc>
      <defs>
        <marker id="lmo9-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="18">Batch dört mikro-batch'e bölünür: 1, 2, 3, 4. F = ileri geçiş, B = geri geçiş</text>
      <text class="t-xs t-b t-start" x="20" y="52">GPU 0</text>
      <rect class="n-accent" x="100" y="36" width="40" height="32" rx="3" />
      <text class="t-xs t-on-accent" x="120" y="52">F1</text>
      <rect class="n-accent" x="143" y="36" width="40" height="32" rx="3" />
      <text class="t-xs t-on-accent" x="163" y="52">F2</text>
      <rect class="n-accent" x="186" y="36" width="40" height="32" rx="3" />
      <text class="t-xs t-on-accent" x="206" y="52">F3</text>
      <rect class="n-accent" x="229" y="36" width="40" height="32" rx="3" />
      <text class="t-xs t-on-accent" x="249" y="52">F4</text>
      <rect class="n-ghost" x="272" y="36" width="40" height="32" rx="3" />
      <rect class="n-ghost" x="315" y="36" width="40" height="32" rx="3" />
      <rect class="n-ghost" x="358" y="36" width="40" height="32" rx="3" />
      <rect class="n-ghost" x="401" y="36" width="40" height="32" rx="3" />
      <rect class="n-ghost" x="444" y="36" width="40" height="32" rx="3" />
      <rect class="n-ghost" x="487" y="36" width="40" height="32" rx="3" />
      <rect class="n-accent" x="530" y="36" width="40" height="32" rx="3" />
      <text class="t-xs t-on-accent" x="550" y="52">B1</text>
      <rect class="n-accent" x="573" y="36" width="40" height="32" rx="3" />
      <text class="t-xs t-on-accent" x="593" y="52">B2</text>
      <rect class="n-accent" x="616" y="36" width="40" height="32" rx="3" />
      <text class="t-xs t-on-accent" x="636" y="52">B3</text>
      <rect class="n-accent" x="659" y="36" width="40" height="32" rx="3" />
      <text class="t-xs t-on-accent" x="679" y="52">B4</text>

      <text class="t-xs t-b t-start" x="20" y="92">GPU 1</text>
      <rect class="n-ghost" x="100" y="76" width="40" height="32" rx="3" />
      <rect class="n-info" x="143" y="76" width="40" height="32" rx="3" />
      <text class="t-xs t-on-info" x="163" y="92">F1</text>
      <rect class="n-info" x="186" y="76" width="40" height="32" rx="3" />
      <text class="t-xs t-on-info" x="206" y="92">F2</text>
      <rect class="n-info" x="229" y="76" width="40" height="32" rx="3" />
      <text class="t-xs t-on-info" x="249" y="92">F3</text>
      <rect class="n-info" x="272" y="76" width="40" height="32" rx="3" />
      <text class="t-xs t-on-info" x="292" y="92">F4</text>
      <rect class="n-ghost" x="315" y="76" width="40" height="32" rx="3" />
      <rect class="n-ghost" x="358" y="76" width="40" height="32" rx="3" />
      <rect class="n-ghost" x="401" y="76" width="40" height="32" rx="3" />
      <rect class="n-ghost" x="444" y="76" width="40" height="32" rx="3" />
      <rect class="n-info" x="487" y="76" width="40" height="32" rx="3" />
      <text class="t-xs t-on-info" x="507" y="92">B1</text>
      <rect class="n-info" x="530" y="76" width="40" height="32" rx="3" />
      <text class="t-xs t-on-info" x="550" y="92">B2</text>
      <rect class="n-info" x="573" y="76" width="40" height="32" rx="3" />
      <text class="t-xs t-on-info" x="593" y="92">B3</text>
      <rect class="n-info" x="616" y="76" width="40" height="32" rx="3" />
      <text class="t-xs t-on-info" x="636" y="92">B4</text>
      <rect class="n-ghost" x="659" y="76" width="40" height="32" rx="3" />

      <text class="t-xs t-b t-start" x="20" y="132">GPU 2</text>
      <rect class="n-ghost" x="100" y="116" width="40" height="32" rx="3" />
      <rect class="n-ghost" x="143" y="116" width="40" height="32" rx="3" />
      <rect class="n-tip" x="186" y="116" width="40" height="32" rx="3" />
      <text class="t-xs t-on-tip" x="206" y="132">F1</text>
      <rect class="n-tip" x="229" y="116" width="40" height="32" rx="3" />
      <text class="t-xs t-on-tip" x="249" y="132">F2</text>
      <rect class="n-tip" x="272" y="116" width="40" height="32" rx="3" />
      <text class="t-xs t-on-tip" x="292" y="132">F3</text>
      <rect class="n-tip" x="315" y="116" width="40" height="32" rx="3" />
      <text class="t-xs t-on-tip" x="335" y="132">F4</text>
      <rect class="n-ghost" x="358" y="116" width="40" height="32" rx="3" />
      <rect class="n-ghost" x="401" y="116" width="40" height="32" rx="3" />
      <rect class="n-tip" x="444" y="116" width="40" height="32" rx="3" />
      <text class="t-xs t-on-tip" x="464" y="132">B1</text>
      <rect class="n-tip" x="487" y="116" width="40" height="32" rx="3" />
      <text class="t-xs t-on-tip" x="507" y="132">B2</text>
      <rect class="n-tip" x="530" y="116" width="40" height="32" rx="3" />
      <text class="t-xs t-on-tip" x="550" y="132">B3</text>
      <rect class="n-tip" x="573" y="116" width="40" height="32" rx="3" />
      <text class="t-xs t-on-tip" x="593" y="132">B4</text>
      <rect class="n-ghost" x="616" y="116" width="40" height="32" rx="3" />
      <rect class="n-ghost" x="659" y="116" width="40" height="32" rx="3" />

      <text class="t-xs t-b t-start" x="20" y="172">GPU 3</text>
      <rect class="n-ghost" x="100" y="156" width="40" height="32" rx="3" />
      <rect class="n-ghost" x="143" y="156" width="40" height="32" rx="3" />
      <rect class="n-ghost" x="186" y="156" width="40" height="32" rx="3" />
      <rect class="n-warn" x="229" y="156" width="40" height="32" rx="3" />
      <text class="t-xs t-on-warn" x="249" y="172">F1</text>
      <rect class="n-warn" x="272" y="156" width="40" height="32" rx="3" />
      <text class="t-xs t-on-warn" x="292" y="172">F2</text>
      <rect class="n-warn" x="315" y="156" width="40" height="32" rx="3" />
      <text class="t-xs t-on-warn" x="335" y="172">F3</text>
      <rect class="n-warn" x="358" y="156" width="40" height="32" rx="3" />
      <text class="t-xs t-on-warn" x="378" y="172">F4</text>
      <rect class="n-warn" x="401" y="156" width="40" height="32" rx="3" />
      <text class="t-xs t-on-warn" x="421" y="172">B1</text>
      <rect class="n-warn" x="444" y="156" width="40" height="32" rx="3" />
      <text class="t-xs t-on-warn" x="464" y="172">B2</text>
      <rect class="n-warn" x="487" y="156" width="40" height="32" rx="3" />
      <text class="t-xs t-on-warn" x="507" y="172">B3</text>
      <rect class="n-warn" x="530" y="156" width="40" height="32" rx="3" />
      <text class="t-xs t-on-warn" x="550" y="172">B4</text>
      <rect class="n-ghost" x="573" y="156" width="40" height="32" rx="3" />
      <rect class="n-ghost" x="616" y="156" width="40" height="32" rx="3" />
      <rect class="n-ghost" x="659" y="156" width="40" height="32" rx="3" />

      <text class="t-xs t-b t-danger" x="400" y="52">kabarcık</text>
      <path class="l-axis" d="M100 222 H699" marker-end="url(#lmo9-ah)" />
      <text class="t-xs t-muted t-end" x="699" y="236">zaman (adım)</text>
      <text class="t-sm" x="400" y="256">Boşta geçen pay: 24 / 56 hücre = %43</text>
    </svg>
  </DiagramFrame>
</template>
