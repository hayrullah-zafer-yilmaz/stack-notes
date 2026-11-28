<template>
  <DiagramFrame caption="Yansımada nesneden türe, türden üyelere gidilir. GetType() nesnenin Type nesnesini verir. Type'tan GetProperties() ile PropertyInfo, GetMethods() ile MethodInfo dizileri alınır; metot listesinde erişimciler ve object'ten kalıtılan metotlar da vardır. Bu nesneler üyeyi anlatır, nesneyi tutmaz: GetValue, SetValue ve Invoke çağrılırken hangi nesne üzerinde çalışılacağı ayrıca verilir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="c402a-title c402a-desc">
      <title id="c402a-title">Nesneden Type'a, Type'tan PropertyInfo ve MethodInfo nesnelerine</title>
      <desc id="c402a-desc">Soldaki kitap nesnesinden GetType() okuyla ortadaki Type kutusuna gidilir. Type kutusundan iki ok çıkar: GetProperties() oku Ad ve Yil özelliklerini tutan PropertyInfo kutusuna, GetMethods() oku MethodInfo kutusuna gider. MethodInfo kutusunda erişimciler, sınıfın kendi metotları ve object'ten kalıtılan metotlar ayrı satırlardadır. Kesikli iki ok sağdaki kutulardan kitap nesnesine geri döner: üstteki GetValue ve SetValue, alttaki Invoke çağrısıdır; ikisi de kitap nesnesini argüman olarak alır.</desc>
      <defs>
        <marker id="c402a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="c402a-aha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="16" y="110" width="120" height="80" rx="8" />
      <text class="t-sm t-b t-on-accent" x="76" y="130">kitap</text>
      <text class="t-xs t-mono t-on-accent" x="76" y="154">Ad = "Nutuk"</text>
      <text class="t-xs t-mono t-on-accent" x="76" y="172">Yil = 1927</text>

      <rect class="n-strong" x="206" y="120" width="130" height="60" rx="8" />
      <text class="t-sm t-mono t-b" x="271" y="140">Type</text>
      <text class="t-xs t-mono" x="271" y="162">Name = "Kitap"</text>

      <rect class="n-info" x="486" y="40" width="218" height="74" rx="8" />
      <text class="t-sm t-mono t-b t-on-info" x="595" y="60">PropertyInfo[]</text>
      <text class="t-xs t-mono t-on-info" x="595" y="82">Ad (get, set)</text>
      <text class="t-xs t-mono t-on-info" x="595" y="100">Yil (get)</text>

      <rect class="n-info" x="486" y="130" width="218" height="148" rx="8" />
      <text class="t-sm t-mono t-b t-on-info" x="595" y="150">MethodInfo[]</text>
      <text class="t-xs t-mono t-on-info" x="595" y="174">get_Ad, set_Ad, get_Yil</text>
      <text class="t-xs t-on-info" x="595" y="190">erişimciler</text>
      <text class="t-xs t-mono t-b t-on-info" x="595" y="212">Kunye, EskiMi</text>
      <text class="t-xs t-on-info" x="595" y="228">sınıfın kendi metotları</text>
      <text class="t-xs t-mono t-on-info" x="595" y="250">GetType, ToString, ...</text>
      <text class="t-xs t-on-info" x="595" y="266">object'ten kalıtılanlar</text>

      <path class="l" d="M136 150 H204" marker-end="url(#c402a-ah)" />
      <text class="t-xs t-mono" x="171" y="140">GetType()</text>

      <path class="l" d="M336 150 H356 V77 H484" marker-end="url(#c402a-ah)" />
      <text class="t-xs t-mono" x="420" y="67">GetProperties()</text>
      <path class="l" d="M356 150 V204 H484" marker-end="url(#c402a-ah)" />
      <text class="t-xs t-mono" x="420" y="194">GetMethods()</text>

      <path class="l-accent l-dash" d="M595 40 V24 H76 V108" marker-end="url(#c402a-aha)" />
      <text class="t-xs t-mono t-accent" x="300" y="13">GetValue(kitap), SetValue(kitap, değer)</text>
      <path class="l-accent l-dash" d="M595 278 V290 H76 V192" marker-end="url(#c402a-aha)" />
      <text class="t-xs t-mono t-accent" x="290" y="279">Invoke(kitap, argümanlar)</text>
    </svg>
  </DiagramFrame>
</template>
