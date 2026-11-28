<template>
  <DiagramFrame caption="Dilbilgisi iki tür ad konumu ayırır. Bir bağlama (binding) ad verilen ya da adla bir bağlamaya başvurulan konumlarda Identifier beklenir ve ayrılmış sözcükler burada kullanılamaz. Nokta işaretinden sonra, nesne değişmezinin anahtarında ve sınıf üyesi adlarında ise IdentifierName beklenir; burada class, if, new gibi sözcükler de geçerlidir.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="b3-title b3-desc">
      <title id="b3-title">Identifier ve IdentifierName konumları</title>
      <desc id="b3-desc">Üç kod satırı token kutularına ayrılmıştır. Birinci satırda let kayit eşittir süslü parantez class iki nokta 'A' süslü parantez; kayit bir Identifier, class bir özellik anahtarı olarak IdentifierName'dir. İkinci satırda kayit nokta class; kayit Identifier, class IdentifierName'dir. Üçüncü satırda let class eşittir 'A'; burada class Identifier konumundadır ve SyntaxError oluşur.</desc>

      <rect class="n-info" x="20" y="8" width="18" height="18" rx="4" />
      <text class="t-sm t-start" x="46" y="17">Identifier: ayrılmış sözcük olamaz</text>
      <rect class="n-tip" x="330" y="8" width="18" height="18" rx="4" />
      <text class="t-sm t-start" x="356" y="17">IdentifierName: her sözcük olabilir</text>

      <text class="t-sm t-b t-start" x="20" y="64">1. Bildirim ve</text>
      <text class="t-sm t-b t-start" x="20" y="82">nesne değişmezi</text>

      <rect class="n" x="190" y="56" width="42" height="32" rx="5" />
      <text class="t-sm t-mono" x="211" y="72">let</text>
      <rect class="n-info" x="238" y="56" width="56" height="32" rx="5" />
      <text class="t-sm t-mono t-on-info" x="266" y="72">kayit</text>
      <rect class="n" x="300" y="56" width="28" height="32" rx="5" />
      <text class="t-sm t-mono" x="314" y="72">=</text>
      <rect class="n" x="334" y="56" width="28" height="32" rx="5" />
      <text class="t-sm t-mono" x="348" y="72">{</text>
      <rect class="n-tip" x="368" y="56" width="56" height="32" rx="5" />
      <text class="t-sm t-mono t-on-tip" x="396" y="72">class</text>
      <rect class="n" x="430" y="56" width="28" height="32" rx="5" />
      <text class="t-sm t-mono" x="444" y="72">:</text>
      <rect class="n" x="464" y="56" width="42" height="32" rx="5" />
      <text class="t-sm t-mono" x="485" y="72">'A'</text>
      <rect class="n" x="512" y="56" width="28" height="32" rx="5" />
      <text class="t-sm t-mono" x="526" y="72">}</text>

      <path class="l-info l-thin" d="M266 90 V100" />
      <text class="t-xs t-info" x="266" y="110">Identifier</text>
      <text class="t-xs t-muted" x="266" y="124">bağlama adı</text>
      <path class="l-tip l-thin" d="M396 90 V100" />
      <text class="t-xs t-tip" x="396" y="110">IdentifierName</text>
      <text class="t-xs t-muted" x="396" y="124">özellik anahtarı</text>
      <text class="t-xs t-tip t-start" x="560" y="72">✓ geçerli</text>

      <text class="t-sm t-b t-start" x="20" y="164">2. Özellik erişimi</text>

      <rect class="n-info" x="190" y="148" width="56" height="32" rx="5" />
      <text class="t-sm t-mono t-on-info" x="218" y="164">kayit</text>
      <rect class="n" x="252" y="148" width="28" height="32" rx="5" />
      <text class="t-sm t-mono" x="266" y="164">.</text>
      <rect class="n-tip" x="286" y="148" width="56" height="32" rx="5" />
      <text class="t-sm t-mono t-on-tip" x="314" y="164">class</text>

      <path class="l-info l-thin" d="M218 182 V192" />
      <text class="t-xs t-info" x="218" y="202">Identifier</text>
      <text class="t-xs t-muted" x="218" y="216">başvuru</text>
      <path class="l-tip l-thin" d="M314 182 V192" />
      <text class="t-xs t-tip" x="314" y="202">IdentifierName</text>
      <text class="t-xs t-muted" x="314" y="216">noktadan sonraki ad</text>
      <text class="t-xs t-tip t-start" x="560" y="164">✓ geçerli → 'A'</text>

      <text class="t-sm t-b t-start" x="20" y="256">3. Hatalı bildirim</text>

      <rect class="n" x="190" y="240" width="42" height="32" rx="5" />
      <text class="t-sm t-mono" x="211" y="256">let</text>
      <rect class="n-danger" x="238" y="240" width="56" height="32" rx="5" />
      <text class="t-sm t-mono t-on-danger" x="266" y="256">class</text>
      <rect class="n" x="300" y="240" width="28" height="32" rx="5" />
      <text class="t-sm t-mono" x="314" y="256">=</text>
      <rect class="n" x="334" y="240" width="42" height="32" rx="5" />
      <text class="t-sm t-mono" x="355" y="256">'A'</text>

      <path class="l-danger l-thin" d="M266 274 V284" />
      <text class="t-xs t-danger" x="266" y="294">Identifier bekleniyordu</text>
      <text class="t-xs t-muted" x="266" y="308">ama class ayrılmış</text>
      <text class="t-xs t-mono t-danger t-start" x="400" y="256">SyntaxError: Unexpected token 'class'</text>
    </svg>
  </DiagramFrame>
</template>
