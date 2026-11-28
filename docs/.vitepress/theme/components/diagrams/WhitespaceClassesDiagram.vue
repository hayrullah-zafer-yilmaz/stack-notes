<template>
  <DiagramFrame caption="ECMA-262 görünmez karakterleri iki sınıfa ayırır. WhiteSpace karakterleri yalnızca token'ları ayırır ve atılır; SP ve NBSP, Unicode'un Zs (boşluk ayıracı) kategorisi üzerinden bu sınıfa girer. LineTerminator karakterleri de token ayırır ama ASI, tek satırlık yorumun sonu ve kısıtlı üretimler için ayrıca hesaba katılır. ZWSP, ZWJ, NEL gibi karakterler ise ikisine de girmez.">
    <svg viewBox="0 0 720 328" role="img" aria-labelledby="c9-title c9-desc">
      <title id="c9-title">WhiteSpace ve LineTerminator sınıfları</title>
      <desc id="c9-desc">Solda WhiteSpace sınıfı: TAB U+0009, VT U+000B, FF U+000C, ZWNBSP U+FEFF ve Unicode Zs kategorisi (SP U+0020, NBSP U+00A0, U+1680, U+2000 ile U+200A arası, U+202F, U+205F, U+3000). Sağda LineTerminator sınıfı: LF U+000A, CR U+000D, LS U+2028, PS U+2029; ayrıca CR LF çifti tek bir satır sonu dizisi sayılır. Altta kırmızı bantta ikisine de girmeyen görünmez karakterler: ZWSP U+200B, ZWNJ U+200C, ZWJ U+200D, U+2060, U+180E ve NEL U+0085.</desc>

      <rect class="n-info" x="20" y="16" width="330" height="230" rx="8" />
      <text class="t-b t-on-info" x="185" y="34">WhiteSpace (boşluk)</text>
      <text class="t-xs t-on-info" x="185" y="50">yalnızca token ayırır, sonra atılır</text>

      <rect class="n-plain" x="36" y="64" width="145" height="30" rx="4" />
      <text class="t-sm" x="108.5" y="79">TAB · U+0009</text>
      <rect class="n-plain" x="189" y="64" width="145" height="30" rx="4" />
      <text class="t-sm" x="261.5" y="79">VT · U+000B</text>
      <rect class="n-plain" x="36" y="100" width="145" height="30" rx="4" />
      <text class="t-sm" x="108.5" y="115">FF · U+000C</text>
      <rect class="n-plain" x="189" y="100" width="145" height="30" rx="4" />
      <text class="t-sm" x="261.5" y="115">ZWNBSP · U+FEFF</text>

      <rect class="n-ghost" x="36" y="140" width="298" height="94" rx="6" />
      <text class="t-sm t-b t-on-info" x="185" y="156">USP: Unicode Zs kategorisi (17 karakter)</text>
      <rect class="n-plain" x="46" y="168" width="136" height="26" rx="4" />
      <text class="t-sm" x="114" y="181">SP · U+0020</text>
      <rect class="n-plain" x="190" y="168" width="136" height="26" rx="4" />
      <text class="t-sm" x="258" y="181">NBSP · U+00A0</text>
      <text class="t-xs t-on-info" x="185" y="214">U+1680, U+2000–U+200A, U+202F, U+205F, U+3000</text>

      <rect class="n-accent" x="370" y="16" width="330" height="230" rx="8" />
      <text class="t-b t-on-accent" x="535" y="34">LineTerminator (satır sonu)</text>
      <text class="t-xs t-on-accent" x="535" y="50">token ayırır; ASI ve yorum sonu için sayılır</text>

      <rect class="n-plain" x="386" y="64" width="145" height="30" rx="4" />
      <text class="t-sm" x="458.5" y="79">LF · U+000A</text>
      <rect class="n-plain" x="539" y="64" width="145" height="30" rx="4" />
      <text class="t-sm" x="611.5" y="79">CR · U+000D</text>
      <rect class="n-plain" x="386" y="100" width="145" height="30" rx="4" />
      <text class="t-sm" x="458.5" y="115">LS · U+2028</text>
      <rect class="n-plain" x="539" y="100" width="145" height="30" rx="4" />
      <text class="t-sm" x="611.5" y="115">PS · U+2029</text>

      <rect class="n-ghost" x="386" y="140" width="298" height="94" rx="6" />
      <text class="t-sm t-b t-on-accent" x="535" y="156">LineTerminatorSequence</text>
      <rect class="n-plain" x="445" y="168" width="180" height="26" rx="4" />
      <text class="t-sm t-mono" x="535" y="181">CR LF → 1 satır sonu</text>
      <text class="t-xs t-on-accent" x="535" y="214">Windows satır sonu: iki karakter, tek satır</text>

      <rect class="n-danger" x="20" y="262" width="680" height="52" rx="8" />
      <text class="t-b t-on-danger" x="360" y="280">İkisi de değil: görünmez ama boşluk sayılmaz</text>
      <text class="t-sm t-on-danger" x="360" y="298">ZWSP U+200B · ZWNJ U+200C · ZWJ U+200D · U+2060 · U+180E · NEL U+0085</text>
    </svg>
  </DiagramFrame>
</template>
