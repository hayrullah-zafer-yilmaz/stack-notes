<template>
  <DiagramFrame caption="Dört bilinen yaklaşımın ana fikri. APE aday talimatlar üretip en iyisini seçer. OPRO, eski prompt'ları ve puanlarını modele gösterip daha iyisini önermesini ister. ProTeGi hatalı örneklerden bir metin eleştirisi yazdırıp prompt'u buna göre düzeltir. DSPy ise tek bir prompt yerine bir programı derler ve örnekleri ile talimatları bir ölçüte göre seçer.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="peg4-title peg4-desc">
      <title id="peg4-title">APE, OPRO, ProTeGi ve DSPy karşılaştırması</title>
      <desc id="peg4-desc">Dört sütun. APE, 2022: model örneklerden aday talimatlar üretir, adaylar puanlanır, en iyisi seçilir. OPRO, 2023: meta-prompt'ta eski prompt'lar ve puanlar vardır, model daha iyisini önerir. ProTeGi, 2023: hatalı örneklerden metin eleştirisi yazılır, prompt düzeltilir, ışın araması yapılır. DSPy, 2023: prompt yerine program yazılır, derleyici örnekleri ve talimatları ayarlar. Altta her yöntemin özü: üret ve seç, geçmişten öğren, hatadan düzelt, programı derle.</desc>

      <rect class="n" x="20" y="20" width="165" height="160" rx="6" />
      <text class="t-b" x="102" y="42">APE</text>
      <text class="t-xs t-muted" x="102" y="62">Zhou ve ark., 2022</text>
      <text class="t-xs" x="102" y="100">Model örneklerden</text>
      <text class="t-xs" x="102" y="118">aday talimatlar üretir.</text>
      <text class="t-xs" x="102" y="136">Adaylar puanlanır,</text>
      <text class="t-xs" x="102" y="154">en iyisi seçilir.</text>

      <rect class="n" x="195" y="20" width="165" height="160" rx="6" />
      <text class="t-b" x="277" y="42">OPRO</text>
      <text class="t-xs t-muted" x="277" y="62">Yang ve ark., 2023</text>
      <text class="t-xs" x="277" y="100">Meta-prompt'ta eski</text>
      <text class="t-xs" x="277" y="118">prompt'lar ve puanlar.</text>
      <text class="t-xs" x="277" y="136">Model daha iyisini</text>
      <text class="t-xs" x="277" y="154">önermeye çalışır.</text>

      <rect class="n" x="370" y="20" width="165" height="160" rx="6" />
      <text class="t-b" x="452" y="42">ProTeGi (APO)</text>
      <text class="t-xs t-muted" x="452" y="62">Pryzant ve ark., 2023</text>
      <text class="t-xs" x="452" y="100">Hatalı örneklerden</text>
      <text class="t-xs" x="452" y="118">eleştiri yazılır.</text>
      <text class="t-xs" x="452" y="136">Prompt buna göre</text>
      <text class="t-xs" x="452" y="154">düzeltilir; ışın araması.</text>

      <rect class="n" x="545" y="20" width="155" height="160" rx="6" />
      <text class="t-b" x="622" y="42">DSPy</text>
      <text class="t-xs t-muted" x="622" y="62">Khattab ve ark., 2023</text>
      <text class="t-xs" x="622" y="100">Prompt yerine program:</text>
      <text class="t-xs" x="622" y="118">imzalar ve modüller.</text>
      <text class="t-xs" x="622" y="136">Derleyici örnekleri</text>
      <text class="t-xs" x="622" y="154">ve talimatları seçer.</text>

      <rect class="n-tip" x="20" y="194" width="165" height="44" rx="6" />
      <text class="t-sm t-b t-on-tip" x="102" y="216">üret ve seç</text>
      <rect class="n-tip" x="195" y="194" width="165" height="44" rx="6" />
      <text class="t-sm t-b t-on-tip" x="277" y="216">geçmişten öğren</text>
      <rect class="n-tip" x="370" y="194" width="165" height="44" rx="6" />
      <text class="t-sm t-b t-on-tip" x="452" y="216">hatadan düzelt</text>
      <rect class="n-tip" x="545" y="194" width="155" height="44" rx="6" />
      <text class="t-sm t-b t-on-tip" x="622" y="216">programı derle</text>
    </svg>
  </DiagramFrame>
</template>
