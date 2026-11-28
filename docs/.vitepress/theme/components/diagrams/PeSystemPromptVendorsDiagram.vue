<template>
  <DiagramFrame caption="Aynı sistem prompt'u üç API'de üç farklı yerde durur (2026 belgelerine göre, şematik). OpenAI'de mesaj listesinde developer rolüyle ya da Responses API'nin instructions alanıyla; Anthropic'te mesajların dışındaki system parametresiyle; Gemini'de contents dışındaki system_instruction alanıyla gönderilir. Model tarafında hepsi sonunda sohbet şablonunun başındaki bir bölüme dönüşür.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="pea8-title pea8-desc">
      <title id="pea8-title">Sistem prompt'unun üç API'deki yeri</title>
      <desc id="pea8-desc">Üç sütun. OpenAI sütununda messages listesinin ilk öğesi developer rolüyle; altında Responses API için instructions alanı. Anthropic sütununda ayrı bir system alanı ve altında user ile assistant mesajları. Gemini sütununda ayrı bir system_instruction alanı ve altında user ile model rolleriyle contents.</desc>

      <text class="t-sm t-b" x="125" y="22">OpenAI</text>
      <text class="t-sm t-b" x="360" y="22">Anthropic</text>
      <text class="t-sm t-b" x="595" y="22">Google Gemini</text>

      <rect class="n-plain" x="20" y="36" width="210" height="190" rx="6" />
      <text class="t-xs t-mono t-start" x="34" y="56">messages: [</text>
      <rect class="n-info" x="44" y="68" width="172" height="26" rx="4" />
      <text class="t-xs t-mono t-on-info" x="130" y="81">developer: kurallar</text>
      <rect class="n" x="44" y="100" width="172" height="26" rx="4" />
      <text class="t-xs t-mono" x="130" y="113">user: ...</text>
      <rect class="n" x="44" y="132" width="172" height="26" rx="4" />
      <text class="t-xs t-mono" x="130" y="145">assistant: ...</text>
      <text class="t-xs t-mono t-start" x="34" y="172">]</text>
      <text class="t-xs t-muted" x="125" y="198">ya da Responses API:</text>
      <text class="t-xs t-mono t-info" x="125" y="214">instructions: kurallar</text>

      <rect class="n-plain" x="255" y="36" width="210" height="190" rx="6" />
      <rect class="n-info" x="279" y="48" width="172" height="26" rx="4" />
      <text class="t-xs t-mono t-on-info" x="365" y="61">system: kurallar</text>
      <text class="t-xs t-mono t-start" x="269" y="94">messages: [</text>
      <rect class="n" x="279" y="106" width="172" height="26" rx="4" />
      <text class="t-xs t-mono" x="365" y="119">user: ...</text>
      <rect class="n" x="279" y="138" width="172" height="26" rx="4" />
      <text class="t-xs t-mono" x="365" y="151">assistant: ...</text>
      <text class="t-xs t-mono t-start" x="269" y="178">]</text>
      <text class="t-xs t-muted" x="360" y="206">system, mesajların dışında</text>

      <rect class="n-plain" x="490" y="36" width="210" height="190" rx="6" />
      <rect class="n-info" x="504" y="48" width="182" height="26" rx="4" />
      <text class="t-xs t-mono t-on-info" x="595" y="61">system_instruction</text>
      <text class="t-xs t-mono t-start" x="504" y="94">contents: [</text>
      <rect class="n" x="514" y="106" width="172" height="26" rx="4" />
      <text class="t-xs t-mono" x="600" y="119">user: ...</text>
      <rect class="n" x="514" y="138" width="172" height="26" rx="4" />
      <text class="t-xs t-mono" x="600" y="151">model: ...</text>
      <text class="t-xs t-mono t-start" x="504" y="178">]</text>
      <text class="t-xs t-muted" x="595" y="206">asistanın rol adı "model"</text>

      <text class="t-xs t-muted" x="360" y="252">Alanların tam adları ve zorunlu alanlar için her sağlayıcının güncel belgelerine bakın.</text>
    </svg>
  </DiagramFrame>
</template>
