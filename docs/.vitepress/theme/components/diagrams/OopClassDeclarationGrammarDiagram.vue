<template>
  <DiagramFrame caption="Bir C# sınıf bildiriminin parçaları, okunuş sırasıyla. Yalnızca class sözcüğü, sınıfın adı ve gövde zorunludur; geri kalan her parça isteğe bağlıdır. Parçalar alt alta yazıldı, çünkü C# satır sonlarını önemsemez.">
    <svg viewBox="0 0 720 350" role="img" aria-labelledby="c301a-title c301a-desc">
      <title id="c301a-title">Bir sınıf bildiriminin dokuz parçası</title>
      <desc id="c301a-desc">Solda Kutu sınıfının bildirimi dokuz satıra bölünmüş: nitelik, belirleyiciler, partial, class Kutu, tür parametresi, birincil yapıcı parametreleri, taban listesi, kısıt ve gövde. Sağda her satırın karşısında parçanın adı yazan bir kutu var. class sözcüğü ile ad ve gövde zorunlu olarak vurgulanmış.</desc>

      <rect class="n-strong" x="20" y="20" width="360" height="286" rx="8" />
      <text class="t-sm t-mono t-start" x="40" y="46">[Serializable]</text>
      <text class="t-sm t-mono t-start" x="40" y="76">public sealed</text>
      <text class="t-sm t-mono t-start" x="40" y="106">partial</text>
      <text class="t-sm t-mono t-b t-start" x="40" y="136">class Kutu</text>
      <text class="t-sm t-mono t-start" x="40" y="166">&lt;T&gt;</text>
      <text class="t-sm t-mono t-start" x="40" y="196">(string etiket, T icerik)</text>
      <text class="t-sm t-mono t-start" x="40" y="226">: Esya(etiket), IComparable&lt;Kutu&lt;T&gt;&gt;</text>
      <text class="t-sm t-mono t-start" x="40" y="256">where T : IComparable&lt;T&gt;</text>
      <text class="t-sm t-mono t-b t-start" x="40" y="286">{ ... }</text>

      <path class="l l-thin l-dash" d="M150 46 H440" />
      <path class="l l-thin l-dash" d="M142 76 H440" />
      <path class="l l-thin l-dash" d="M98 106 H440" />
      <path class="l l-thin l-dash" d="M126 136 H440" />
      <path class="l l-thin l-dash" d="M70 166 H440" />
      <path class="l l-thin l-dash" d="M228 196 H440" />
      <path class="l l-thin l-dash" d="M307 226 H440" />
      <path class="l l-thin l-dash" d="M221 256 H440" />
      <path class="l l-thin l-dash" d="M98 286 H440" />

      <rect class="n" x="440" y="34" width="260" height="24" rx="5" />
      <text class="t-xs" x="570" y="46">nitelikler</text>
      <rect class="n" x="440" y="64" width="260" height="24" rx="5" />
      <text class="t-xs" x="570" y="76">belirleyiciler (erişim, sealed...)</text>
      <rect class="n" x="440" y="94" width="260" height="24" rx="5" />
      <text class="t-xs" x="570" y="106">partial: başka parçalar olabilir</text>
      <rect class="n-accent" x="440" y="124" width="260" height="24" rx="5" />
      <text class="t-xs t-b t-on-accent" x="570" y="136">class sözcüğü ve sınıfın adı</text>
      <rect class="n" x="440" y="154" width="260" height="24" rx="5" />
      <text class="t-xs" x="570" y="166">tür parametreleri</text>
      <rect class="n" x="440" y="184" width="260" height="24" rx="5" />
      <text class="t-xs" x="570" y="196">birincil yapıcı parametreleri (C# 12)</text>
      <rect class="n" x="440" y="214" width="260" height="24" rx="5" />
      <text class="t-xs" x="570" y="226">taban listesi: sınıf, sonra arayüzler</text>
      <rect class="n" x="440" y="244" width="260" height="24" rx="5" />
      <text class="t-xs" x="570" y="256">tür parametresi kısıtları</text>
      <rect class="n-accent" x="440" y="274" width="260" height="24" rx="5" />
      <text class="t-xs t-b t-on-accent" x="570" y="286">gövde: üyeler (ya da yalnızca ;)</text>

      <rect class="n-accent" x="440" y="320" width="18" height="14" rx="3" />
      <text class="t-xs t-start" x="466" y="327">zorunlu</text>
      <rect class="n" x="540" y="320" width="18" height="14" rx="3" />
      <text class="t-xs t-start" x="566" y="327">isteğe bağlı</text>
    </svg>
  </DiagramFrame>
</template>
