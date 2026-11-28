<template>
  <DiagramFrame caption="Dizinleyici, parametre alan bir özelliktir. Derleyici karne[&quot;Fizik&quot;] yazımını Item adlı özelliğin get_Item ve set_Item metotlarına çevirir; ders adı bu metotlara parametre olarak gider. Sıradan bir özellik olan Ortalama ise parametresiz get_Ortalama metoduna dönüşür.">
    <svg viewBox="0 0 720 240" role="img" aria-labelledby="c304c-title c304c-desc">
      <title id="c304c-title">Dizinleyici yazımı ve derlenmiş hali</title>
      <desc id="c304c-desc">Solda üç C# satırı, sağda her birinin derlenmiş karşılığı. karne["Fizik"] = 72 satırı set_Item("Fizik", 72) çağrısına, karne["Fizik"] okuması get_Item("Fizik") çağrısına, karne.Ortalama okuması get_Ortalama() çağrısına dönüşür. Altta, dizinleyicinin adı Item olan ve parametre alan bir özellik olduğu yazıyor.</desc>
      <defs>
        <marker id="c304c-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-muted" x="160" y="24">kaynak kod</text>
      <text class="t-xs t-muted" x="560" y="24">derlenmiş hali</text>

      <rect class="n" x="20" y="38" width="280" height="38" rx="6" />
      <text class="t-sm t-mono" x="160" y="57">karne["Fizik"] = 72;</text>
      <rect class="n-accent" x="420" y="38" width="280" height="38" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="560" y="57">set_Item("Fizik", 72)</text>
      <path class="l-accent" d="M300 57 H416" marker-end="url(#c304c-ah)" />

      <rect class="n" x="20" y="90" width="280" height="38" rx="6" />
      <text class="t-sm t-mono" x="160" y="109">int not = karne["Fizik"];</text>
      <rect class="n-accent" x="420" y="90" width="280" height="38" rx="6" />
      <text class="t-sm t-mono t-on-accent" x="560" y="109">get_Item("Fizik")</text>
      <path class="l-accent" d="M300 109 H416" marker-end="url(#c304c-ah)" />

      <rect class="n" x="20" y="142" width="280" height="38" rx="6" />
      <text class="t-sm t-mono" x="160" y="161">double o = karne.Ortalama;</text>
      <rect class="n-info" x="420" y="142" width="280" height="38" rx="6" />
      <text class="t-sm t-mono t-on-info" x="560" y="161">get_Ortalama()</text>
      <path class="l-accent" d="M300 161 H416" marker-end="url(#c304c-ah)" />

      <text class="t-sm" x="360" y="212">dizinleyici = adı Item olan ve parametre alan özellik</text>
    </svg>
  </DiagramFrame>
</template>
