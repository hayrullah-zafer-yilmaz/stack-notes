<template>
  <DiagramFrame caption="JavaScript'te bir sınıf, çalışma anında oluşan bir fonksiyon nesnesidir; bir değişkende, bir nesnenin özelliğinde, bir parametrede ya da bir dönüş değerinde taşınabilir. C#'ta sınıf derleme anında sabitlenir ve derlemenin tür bilgisine yazılır. Çalışma anında elinize geçen şey sınıfın kendisi değil, onun tarifidir (Type) ya da nesne üretme tarifidir (lambda).">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="c302a-title c302a-desc">
      <title id="c302a-title">JavaScript'te değer olarak sınıf, C#'ta derleme anında sabitlenen sınıf</title>
      <desc id="c302a-desc">Solda ortada bir sınıf ifadesinden oluşan fonksiyon nesnesi var. Ona dört yerden ok geliyor: const Kitap değişkeni, sekiller.daire özelliği, uret fonksiyonunun Sinif parametresi ve bir fonksiyonun return class ifadesi. Sağda class Daire kaynak kodu derleyiciden geçip derlemenin tür bilgisine yazılıyor. Oradan çalışma anında iki şey elde ediliyor: typeof(Daire) ile bir Type nesnesi ve new Daire çağıran bir lambda.</desc>
      <defs>
        <marker id="c302a-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="180" y="18">JavaScript: sınıf bir değerdir</text>
      <text class="t-sm t-b" x="540" y="18">C#: sınıf derleme anında sabitlenir</text>
      <path class="l l-thin l-dash" d="M360 10 V290" />

      <rect class="n" x="20" y="40" width="140" height="44" rx="6" />
      <text class="t-sm t-mono t-b" x="90" y="56">const Kitap</text>
      <text class="t-xs t-muted" x="90" y="74">değişken</text>
      <rect class="n" x="200" y="40" width="140" height="44" rx="6" />
      <text class="t-sm t-mono t-b" x="270" y="56">sekiller.daire</text>
      <text class="t-xs t-muted" x="270" y="74">nesnenin özelliği</text>

      <rect class="n-accent" x="105" y="122" width="150" height="56" rx="8" />
      <text class="t-sm t-mono t-b t-on-accent" x="180" y="142">class { ... }</text>
      <text class="t-xs t-on-accent" x="180" y="162">fonksiyon nesnesi</text>

      <rect class="n" x="20" y="216" width="140" height="44" rx="6" />
      <text class="t-sm t-mono t-b" x="90" y="232">uret(Sinif, 3)</text>
      <text class="t-xs t-muted" x="90" y="250">parametre</text>
      <rect class="n" x="200" y="216" width="140" height="44" rx="6" />
      <text class="t-xs t-mono t-b" x="270" y="232">return class {...}</text>
      <text class="t-xs t-muted" x="270" y="250">dönüş değeri</text>

      <path class="l" d="M90 84 L135 120" marker-end="url(#c302a-ah)" />
      <path class="l" d="M270 84 L225 120" marker-end="url(#c302a-ah)" />
      <path class="l" d="M90 216 L135 180" marker-end="url(#c302a-ah)" />
      <path class="l" d="M270 216 L225 180" marker-end="url(#c302a-ah)" />
      <text class="t-xs t-muted" x="180" y="284">çalışma anında oluşur</text>

      <rect class="n" x="400" y="40" width="280" height="44" rx="6" />
      <text class="t-sm t-mono t-b" x="540" y="56">class Daire { ... }</text>
      <text class="t-xs t-muted" x="540" y="74">kaynak kod</text>

      <path class="l" d="M540 84 V110" marker-end="url(#c302a-ah)" />
      <text class="t-xs t-muted t-start" x="550" y="98">derleyici</text>

      <rect class="n-tip" x="400" y="112" width="280" height="40" rx="6" />
      <text class="t-sm t-on-tip" x="540" y="132">derleme: tür bilgisi (metadata)</text>

      <path class="l" d="M490 152 L460 190" marker-end="url(#c302a-ah)" />
      <path class="l" d="M590 152 L620 190" marker-end="url(#c302a-ah)" />
      <text class="t-xs t-muted" x="540" y="176">çalışma anı</text>

      <rect class="n-info" x="380" y="192" width="155" height="56" rx="6" />
      <text class="t-sm t-mono t-b t-on-info" x="457" y="212">typeof(Daire)</text>
      <text class="t-xs t-on-info" x="457" y="232">Type: sınıfın tarifi</text>
      <rect class="n-info" x="545" y="192" width="155" height="56" rx="6" />
      <text class="t-xs t-mono t-b t-on-info" x="622" y="212">() =&gt; new Daire(3)</text>
      <text class="t-xs t-on-info" x="622" y="232">lambda: üretme tarifi</text>

      <text class="t-xs t-muted" x="540" y="284">sınıfın adı bir değer değil, bir türdür</text>
    </svg>
  </DiagramFrame>
</template>
