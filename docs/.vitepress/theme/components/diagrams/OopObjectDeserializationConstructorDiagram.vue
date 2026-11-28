<template>
  <DiagramFrame caption="System.Text.Json bir nesneyi kurmak için yapıcıyı bu sırayla seçer. [JsonConstructor] ile işaretli bir yapıcı varsa o çağrılır. Yoksa public parametresiz yapıcı varsa önce o çalışır, değerler sonra set ya da init ile yazılır ve yapıcıdaki denetim bu değerleri hiç görmez. Yoksa tek bir parametreli yapıcı varsa o çağrılır. Hiçbiri yoksa okuma NotSupportedException ile durur.">
    <svg viewBox="0 0 720 336" role="img" aria-labelledby="c409a-title c409a-desc">
      <title id="c409a-title">Ters serileştiricinin yapıcı seçimi</title>
      <desc id="c409a-desc">Solda alt alta üç soru kutusu: JsonConstructor işaretli yapıcı var mı, public parametresiz yapıcı var mı, tek parametreli yapıcı mı var. Her sorudan sağa giden evet oku bir sonuca varır: değerler parametre olarak verilir, önce yapıcı sonra set çalışır ya da kaydın yapıcısı çağrılır. Son sorunun hayır oku kırmızı NotSupportedException kutusuna iner.</desc>
      <defs>
        <marker id="c409a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-plain" x="20" y="14" width="300" height="36" rx="6" />
      <text class="t-xs t-mono" x="170" y="32">{"Ad":"Mert","Yas":30}</text>
      <path class="l" d="M170 50 V72" marker-end="url(#c409a-ah)" />

      <rect class="n" x="20" y="76" width="300" height="44" rx="6" />
      <text class="t-xs" x="170" y="98">[JsonConstructor] işaretli yapıcı var mı?</text>
      <rect class="n" x="20" y="148" width="300" height="44" rx="6" />
      <text class="t-xs" x="170" y="170">public parametresiz yapıcı var mı?</text>
      <rect class="n" x="20" y="220" width="300" height="44" rx="6" />
      <text class="t-xs" x="170" y="242">Tek yapıcı var ve parametreli mi?</text>

      <path class="l" d="M170 120 V144" marker-end="url(#c409a-ah)" />
      <text class="t-xs t-muted t-start" x="178" y="133">hayır</text>
      <path class="l" d="M170 192 V216" marker-end="url(#c409a-ah)" />
      <text class="t-xs t-muted t-start" x="178" y="205">hayır</text>
      <path class="l" d="M170 264 V284" marker-end="url(#c409a-ah)" />
      <text class="t-xs t-muted t-start" x="178" y="275">hayır</text>

      <path class="l" d="M320 98 H396" marker-end="url(#c409a-ah)" />
      <text class="t-xs t-muted" x="358" y="88">evet</text>
      <path class="l" d="M320 170 H396" marker-end="url(#c409a-ah)" />
      <text class="t-xs t-muted" x="358" y="160">evet</text>
      <path class="l" d="M320 242 H396" marker-end="url(#c409a-ah)" />
      <text class="t-xs t-muted" x="358" y="232">evet</text>

      <rect class="n-tip" x="400" y="76" width="300" height="44" rx="6" />
      <text class="t-sm t-on-tip" x="550" y="91">O yapıcı çağrılır</text>
      <text class="t-xs t-on-tip" x="550" y="109">JSON değerleri parametre olur, denetim çalışır</text>
      <rect class="n-warn" x="400" y="148" width="300" height="44" rx="6" />
      <text class="t-sm t-on-warn" x="550" y="163">Önce yapıcı, sonra set / init</text>
      <text class="t-xs t-on-warn" x="550" y="181">yapıcıdaki denetim değerleri görmez</text>
      <rect class="n-tip" x="400" y="220" width="300" height="44" rx="6" />
      <text class="t-sm t-on-tip" x="550" y="235">O yapıcı çağrılır (kayıtlar)</text>
      <text class="t-xs t-on-tip" x="550" y="253">parametre adları özelliklere uymalı</text>

      <rect class="n-danger" x="20" y="288" width="300" height="36" rx="6" />
      <text class="t-xs t-on-danger" x="170" y="306">NotSupportedException: uygun yapıcı yok</text>
    </svg>
  </DiagramFrame>
</template>
