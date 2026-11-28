<template>
  <DiagramFrame caption="Aynı dört aşama ve sekiz mikro-batch için GPipe ile 1F1B (one forward, one backward) çizelgeleri. Boşta geçen süre aynıdır. 1F1B'de bir GPU, geri geçişini bekleyen en fazla dört mikro-batch'in aktivasyonunu tutar; GPipe'ta sekizinin birden tutulması gerekir.">
    <svg viewBox="0 0 720 350" role="img" aria-labelledby="lmo10-title lmo10-desc">
      <title id="lmo10-title">GPipe ve 1F1B çizelgelerinin karşılaştırması</title>
      <desc id="lmo10-desc">Üstte GPipe, altta 1F1B çizelgesi; her birinde dört GPU satırı ve yirmi iki zaman sütunu vardır. GPipe'ta F1'den F8'e kadar bütün ileri geçişler önce gelir. 1F1B'de ilk ileri geçişlerden sonra GPU'lar ileri ve geri geçişleri sırayla yapar. Sağ sütun, GPU başına bellekte bekleyen en fazla mikro-batch sayısını verir: GPipe'ta 8, 1F1B'de 4, 3, 2 ve 1.</desc>

      <text class="t-sm t-b t-start" x="20" y="20">GPipe: önce bütün ileri geçişler, sonra bütün geri geçişler</text>
      <text class="t-xs t-b t-start" x="20" y="49">GPU 0</text>
      <rect class="n-accent" x="80" y="36" width="23" height="26" rx="3" />
      <text class="t-xs t-on-accent" x="91.5" y="49">F1</text>
      <rect class="n-accent" x="105" y="36" width="23" height="26" rx="3" />
      <text class="t-xs t-on-accent" x="116.5" y="49">F2</text>
      <rect class="n-accent" x="130" y="36" width="23" height="26" rx="3" />
      <text class="t-xs t-on-accent" x="141.5" y="49">F3</text>
      <rect class="n-accent" x="155" y="36" width="23" height="26" rx="3" />
      <text class="t-xs t-on-accent" x="166.5" y="49">F4</text>
      <rect class="n-accent" x="180" y="36" width="23" height="26" rx="3" />
      <text class="t-xs t-on-accent" x="191.5" y="49">F5</text>
      <rect class="n-accent" x="205" y="36" width="23" height="26" rx="3" />
      <text class="t-xs t-on-accent" x="216.5" y="49">F6</text>
      <rect class="n-accent" x="230" y="36" width="23" height="26" rx="3" />
      <text class="t-xs t-on-accent" x="241.5" y="49">F7</text>
      <rect class="n-accent" x="255" y="36" width="23" height="26" rx="3" />
      <text class="t-xs t-on-accent" x="266.5" y="49">F8</text>
      <rect class="n-ghost" x="280" y="36" width="23" height="26" rx="3" />
      <rect class="n-ghost" x="305" y="36" width="23" height="26" rx="3" />
      <rect class="n-ghost" x="330" y="36" width="23" height="26" rx="3" />
      <rect class="n-ghost" x="355" y="36" width="23" height="26" rx="3" />
      <rect class="n-ghost" x="380" y="36" width="23" height="26" rx="3" />
      <rect class="n-ghost" x="405" y="36" width="23" height="26" rx="3" />
      <rect class="n-accent" x="430" y="36" width="23" height="26" rx="3" />
      <text class="t-xs t-on-accent" x="441.5" y="49">B1</text>
      <rect class="n-accent" x="455" y="36" width="23" height="26" rx="3" />
      <text class="t-xs t-on-accent" x="466.5" y="49">B2</text>
      <rect class="n-accent" x="480" y="36" width="23" height="26" rx="3" />
      <text class="t-xs t-on-accent" x="491.5" y="49">B3</text>
      <rect class="n-accent" x="505" y="36" width="23" height="26" rx="3" />
      <text class="t-xs t-on-accent" x="516.5" y="49">B4</text>
      <rect class="n-accent" x="530" y="36" width="23" height="26" rx="3" />
      <text class="t-xs t-on-accent" x="541.5" y="49">B5</text>
      <rect class="n-accent" x="555" y="36" width="23" height="26" rx="3" />
      <text class="t-xs t-on-accent" x="566.5" y="49">B6</text>
      <rect class="n-accent" x="580" y="36" width="23" height="26" rx="3" />
      <text class="t-xs t-on-accent" x="591.5" y="49">B7</text>
      <rect class="n-accent" x="605" y="36" width="23" height="26" rx="3" />
      <text class="t-xs t-on-accent" x="616.5" y="49">B8</text>

      <text class="t-xs t-b t-start" x="20" y="79">GPU 1</text>
      <rect class="n-ghost" x="80" y="66" width="23" height="26" rx="3" />
      <rect class="n-info" x="105" y="66" width="23" height="26" rx="3" />
      <text class="t-xs t-on-info" x="116.5" y="79">F1</text>
      <rect class="n-info" x="130" y="66" width="23" height="26" rx="3" />
      <text class="t-xs t-on-info" x="141.5" y="79">F2</text>
      <rect class="n-info" x="155" y="66" width="23" height="26" rx="3" />
      <text class="t-xs t-on-info" x="166.5" y="79">F3</text>
      <rect class="n-info" x="180" y="66" width="23" height="26" rx="3" />
      <text class="t-xs t-on-info" x="191.5" y="79">F4</text>
      <rect class="n-info" x="205" y="66" width="23" height="26" rx="3" />
      <text class="t-xs t-on-info" x="216.5" y="79">F5</text>
      <rect class="n-info" x="230" y="66" width="23" height="26" rx="3" />
      <text class="t-xs t-on-info" x="241.5" y="79">F6</text>
      <rect class="n-info" x="255" y="66" width="23" height="26" rx="3" />
      <text class="t-xs t-on-info" x="266.5" y="79">F7</text>
      <rect class="n-info" x="280" y="66" width="23" height="26" rx="3" />
      <text class="t-xs t-on-info" x="291.5" y="79">F8</text>
      <rect class="n-ghost" x="305" y="66" width="23" height="26" rx="3" />
      <rect class="n-ghost" x="330" y="66" width="23" height="26" rx="3" />
      <rect class="n-ghost" x="355" y="66" width="23" height="26" rx="3" />
      <rect class="n-ghost" x="380" y="66" width="23" height="26" rx="3" />
      <rect class="n-info" x="405" y="66" width="23" height="26" rx="3" />
      <text class="t-xs t-on-info" x="416.5" y="79">B1</text>
      <rect class="n-info" x="430" y="66" width="23" height="26" rx="3" />
      <text class="t-xs t-on-info" x="441.5" y="79">B2</text>
      <rect class="n-info" x="455" y="66" width="23" height="26" rx="3" />
      <text class="t-xs t-on-info" x="466.5" y="79">B3</text>
      <rect class="n-info" x="480" y="66" width="23" height="26" rx="3" />
      <text class="t-xs t-on-info" x="491.5" y="79">B4</text>
      <rect class="n-info" x="505" y="66" width="23" height="26" rx="3" />
      <text class="t-xs t-on-info" x="516.5" y="79">B5</text>
      <rect class="n-info" x="530" y="66" width="23" height="26" rx="3" />
      <text class="t-xs t-on-info" x="541.5" y="79">B6</text>
      <rect class="n-info" x="555" y="66" width="23" height="26" rx="3" />
      <text class="t-xs t-on-info" x="566.5" y="79">B7</text>
      <rect class="n-info" x="580" y="66" width="23" height="26" rx="3" />
      <text class="t-xs t-on-info" x="591.5" y="79">B8</text>
      <rect class="n-ghost" x="605" y="66" width="23" height="26" rx="3" />

      <text class="t-xs t-b t-start" x="20" y="109">GPU 2</text>
      <rect class="n-ghost" x="80" y="96" width="23" height="26" rx="3" />
      <rect class="n-ghost" x="105" y="96" width="23" height="26" rx="3" />
      <rect class="n-tip" x="130" y="96" width="23" height="26" rx="3" />
      <text class="t-xs t-on-tip" x="141.5" y="109">F1</text>
      <rect class="n-tip" x="155" y="96" width="23" height="26" rx="3" />
      <text class="t-xs t-on-tip" x="166.5" y="109">F2</text>
      <rect class="n-tip" x="180" y="96" width="23" height="26" rx="3" />
      <text class="t-xs t-on-tip" x="191.5" y="109">F3</text>
      <rect class="n-tip" x="205" y="96" width="23" height="26" rx="3" />
      <text class="t-xs t-on-tip" x="216.5" y="109">F4</text>
      <rect class="n-tip" x="230" y="96" width="23" height="26" rx="3" />
      <text class="t-xs t-on-tip" x="241.5" y="109">F5</text>
      <rect class="n-tip" x="255" y="96" width="23" height="26" rx="3" />
      <text class="t-xs t-on-tip" x="266.5" y="109">F6</text>
      <rect class="n-tip" x="280" y="96" width="23" height="26" rx="3" />
      <text class="t-xs t-on-tip" x="291.5" y="109">F7</text>
      <rect class="n-tip" x="305" y="96" width="23" height="26" rx="3" />
      <text class="t-xs t-on-tip" x="316.5" y="109">F8</text>
      <rect class="n-ghost" x="330" y="96" width="23" height="26" rx="3" />
      <rect class="n-ghost" x="355" y="96" width="23" height="26" rx="3" />
      <rect class="n-tip" x="380" y="96" width="23" height="26" rx="3" />
      <text class="t-xs t-on-tip" x="391.5" y="109">B1</text>
      <rect class="n-tip" x="405" y="96" width="23" height="26" rx="3" />
      <text class="t-xs t-on-tip" x="416.5" y="109">B2</text>
      <rect class="n-tip" x="430" y="96" width="23" height="26" rx="3" />
      <text class="t-xs t-on-tip" x="441.5" y="109">B3</text>
      <rect class="n-tip" x="455" y="96" width="23" height="26" rx="3" />
      <text class="t-xs t-on-tip" x="466.5" y="109">B4</text>
      <rect class="n-tip" x="480" y="96" width="23" height="26" rx="3" />
      <text class="t-xs t-on-tip" x="491.5" y="109">B5</text>
      <rect class="n-tip" x="505" y="96" width="23" height="26" rx="3" />
      <text class="t-xs t-on-tip" x="516.5" y="109">B6</text>
      <rect class="n-tip" x="530" y="96" width="23" height="26" rx="3" />
      <text class="t-xs t-on-tip" x="541.5" y="109">B7</text>
      <rect class="n-tip" x="555" y="96" width="23" height="26" rx="3" />
      <text class="t-xs t-on-tip" x="566.5" y="109">B8</text>
      <rect class="n-ghost" x="580" y="96" width="23" height="26" rx="3" />
      <rect class="n-ghost" x="605" y="96" width="23" height="26" rx="3" />

      <text class="t-xs t-b t-start" x="20" y="139">GPU 3</text>
      <rect class="n-ghost" x="80" y="126" width="23" height="26" rx="3" />
      <rect class="n-ghost" x="105" y="126" width="23" height="26" rx="3" />
      <rect class="n-ghost" x="130" y="126" width="23" height="26" rx="3" />
      <rect class="n-warn" x="155" y="126" width="23" height="26" rx="3" />
      <text class="t-xs t-on-warn" x="166.5" y="139">F1</text>
      <rect class="n-warn" x="180" y="126" width="23" height="26" rx="3" />
      <text class="t-xs t-on-warn" x="191.5" y="139">F2</text>
      <rect class="n-warn" x="205" y="126" width="23" height="26" rx="3" />
      <text class="t-xs t-on-warn" x="216.5" y="139">F3</text>
      <rect class="n-warn" x="230" y="126" width="23" height="26" rx="3" />
      <text class="t-xs t-on-warn" x="241.5" y="139">F4</text>
      <rect class="n-warn" x="255" y="126" width="23" height="26" rx="3" />
      <text class="t-xs t-on-warn" x="266.5" y="139">F5</text>
      <rect class="n-warn" x="280" y="126" width="23" height="26" rx="3" />
      <text class="t-xs t-on-warn" x="291.5" y="139">F6</text>
      <rect class="n-warn" x="305" y="126" width="23" height="26" rx="3" />
      <text class="t-xs t-on-warn" x="316.5" y="139">F7</text>
      <rect class="n-warn" x="330" y="126" width="23" height="26" rx="3" />
      <text class="t-xs t-on-warn" x="341.5" y="139">F8</text>
      <rect class="n-warn" x="355" y="126" width="23" height="26" rx="3" />
      <text class="t-xs t-on-warn" x="366.5" y="139">B1</text>
      <rect class="n-warn" x="380" y="126" width="23" height="26" rx="3" />
      <text class="t-xs t-on-warn" x="391.5" y="139">B2</text>
      <rect class="n-warn" x="405" y="126" width="23" height="26" rx="3" />
      <text class="t-xs t-on-warn" x="416.5" y="139">B3</text>
      <rect class="n-warn" x="430" y="126" width="23" height="26" rx="3" />
      <text class="t-xs t-on-warn" x="441.5" y="139">B4</text>
      <rect class="n-warn" x="455" y="126" width="23" height="26" rx="3" />
      <text class="t-xs t-on-warn" x="466.5" y="139">B5</text>
      <rect class="n-warn" x="480" y="126" width="23" height="26" rx="3" />
      <text class="t-xs t-on-warn" x="491.5" y="139">B6</text>
      <rect class="n-warn" x="505" y="126" width="23" height="26" rx="3" />
      <text class="t-xs t-on-warn" x="516.5" y="139">B7</text>
      <rect class="n-warn" x="530" y="126" width="23" height="26" rx="3" />
      <text class="t-xs t-on-warn" x="541.5" y="139">B8</text>
      <rect class="n-ghost" x="555" y="126" width="23" height="26" rx="3" />
      <rect class="n-ghost" x="580" y="126" width="23" height="26" rx="3" />
      <rect class="n-ghost" x="605" y="126" width="23" height="26" rx="3" />

      <text class="t-xs t-muted" x="668" y="20">bellekte</text>
      <text class="t-sm t-b" x="668" y="49">en çok 8</text>
      <text class="t-sm t-b" x="668" y="79">en çok 8</text>
      <text class="t-sm t-b" x="668" y="109">en çok 8</text>
      <text class="t-sm t-b" x="668" y="139">en çok 8</text>
      <text class="t-sm t-b t-start" x="20" y="170">1F1B: ısınmadan sonra bir ileri, bir geri</text>
      <text class="t-xs t-b t-start" x="20" y="199">GPU 0</text>
      <rect class="n-accent" x="80" y="186" width="23" height="26" rx="3" />
      <text class="t-xs t-on-accent" x="91.5" y="199">F1</text>
      <rect class="n-accent" x="105" y="186" width="23" height="26" rx="3" />
      <text class="t-xs t-on-accent" x="116.5" y="199">F2</text>
      <rect class="n-accent" x="130" y="186" width="23" height="26" rx="3" />
      <text class="t-xs t-on-accent" x="141.5" y="199">F3</text>
      <rect class="n-accent" x="155" y="186" width="23" height="26" rx="3" />
      <text class="t-xs t-on-accent" x="166.5" y="199">F4</text>
      <rect class="n-ghost" x="180" y="186" width="23" height="26" rx="3" />
      <rect class="n-ghost" x="205" y="186" width="23" height="26" rx="3" />
      <rect class="n-ghost" x="230" y="186" width="23" height="26" rx="3" />
      <rect class="n-accent" x="255" y="186" width="23" height="26" rx="3" />
      <text class="t-xs t-on-accent" x="266.5" y="199">B1</text>
      <rect class="n-accent" x="280" y="186" width="23" height="26" rx="3" />
      <text class="t-xs t-on-accent" x="291.5" y="199">F5</text>
      <rect class="n-accent" x="305" y="186" width="23" height="26" rx="3" />
      <text class="t-xs t-on-accent" x="316.5" y="199">B2</text>
      <rect class="n-accent" x="330" y="186" width="23" height="26" rx="3" />
      <text class="t-xs t-on-accent" x="341.5" y="199">F6</text>
      <rect class="n-accent" x="355" y="186" width="23" height="26" rx="3" />
      <text class="t-xs t-on-accent" x="366.5" y="199">B3</text>
      <rect class="n-accent" x="380" y="186" width="23" height="26" rx="3" />
      <text class="t-xs t-on-accent" x="391.5" y="199">F7</text>
      <rect class="n-accent" x="405" y="186" width="23" height="26" rx="3" />
      <text class="t-xs t-on-accent" x="416.5" y="199">B4</text>
      <rect class="n-accent" x="430" y="186" width="23" height="26" rx="3" />
      <text class="t-xs t-on-accent" x="441.5" y="199">F8</text>
      <rect class="n-accent" x="455" y="186" width="23" height="26" rx="3" />
      <text class="t-xs t-on-accent" x="466.5" y="199">B5</text>
      <rect class="n-ghost" x="480" y="186" width="23" height="26" rx="3" />
      <rect class="n-accent" x="505" y="186" width="23" height="26" rx="3" />
      <text class="t-xs t-on-accent" x="516.5" y="199">B6</text>
      <rect class="n-ghost" x="530" y="186" width="23" height="26" rx="3" />
      <rect class="n-accent" x="555" y="186" width="23" height="26" rx="3" />
      <text class="t-xs t-on-accent" x="566.5" y="199">B7</text>
      <rect class="n-ghost" x="580" y="186" width="23" height="26" rx="3" />
      <rect class="n-accent" x="605" y="186" width="23" height="26" rx="3" />
      <text class="t-xs t-on-accent" x="616.5" y="199">B8</text>

      <text class="t-xs t-b t-start" x="20" y="229">GPU 1</text>
      <rect class="n-ghost" x="80" y="216" width="23" height="26" rx="3" />
      <rect class="n-info" x="105" y="216" width="23" height="26" rx="3" />
      <text class="t-xs t-on-info" x="116.5" y="229">F1</text>
      <rect class="n-info" x="130" y="216" width="23" height="26" rx="3" />
      <text class="t-xs t-on-info" x="141.5" y="229">F2</text>
      <rect class="n-info" x="155" y="216" width="23" height="26" rx="3" />
      <text class="t-xs t-on-info" x="166.5" y="229">F3</text>
      <rect class="n-ghost" x="180" y="216" width="23" height="26" rx="3" />
      <rect class="n-ghost" x="205" y="216" width="23" height="26" rx="3" />
      <rect class="n-info" x="230" y="216" width="23" height="26" rx="3" />
      <text class="t-xs t-on-info" x="241.5" y="229">B1</text>
      <rect class="n-info" x="255" y="216" width="23" height="26" rx="3" />
      <text class="t-xs t-on-info" x="266.5" y="229">F4</text>
      <rect class="n-info" x="280" y="216" width="23" height="26" rx="3" />
      <text class="t-xs t-on-info" x="291.5" y="229">B2</text>
      <rect class="n-info" x="305" y="216" width="23" height="26" rx="3" />
      <text class="t-xs t-on-info" x="316.5" y="229">F5</text>
      <rect class="n-info" x="330" y="216" width="23" height="26" rx="3" />
      <text class="t-xs t-on-info" x="341.5" y="229">B3</text>
      <rect class="n-info" x="355" y="216" width="23" height="26" rx="3" />
      <text class="t-xs t-on-info" x="366.5" y="229">F6</text>
      <rect class="n-info" x="380" y="216" width="23" height="26" rx="3" />
      <text class="t-xs t-on-info" x="391.5" y="229">B4</text>
      <rect class="n-info" x="405" y="216" width="23" height="26" rx="3" />
      <text class="t-xs t-on-info" x="416.5" y="229">F7</text>
      <rect class="n-info" x="430" y="216" width="23" height="26" rx="3" />
      <text class="t-xs t-on-info" x="441.5" y="229">B5</text>
      <rect class="n-info" x="455" y="216" width="23" height="26" rx="3" />
      <text class="t-xs t-on-info" x="466.5" y="229">F8</text>
      <rect class="n-info" x="480" y="216" width="23" height="26" rx="3" />
      <text class="t-xs t-on-info" x="491.5" y="229">B6</text>
      <rect class="n-ghost" x="505" y="216" width="23" height="26" rx="3" />
      <rect class="n-info" x="530" y="216" width="23" height="26" rx="3" />
      <text class="t-xs t-on-info" x="541.5" y="229">B7</text>
      <rect class="n-ghost" x="555" y="216" width="23" height="26" rx="3" />
      <rect class="n-info" x="580" y="216" width="23" height="26" rx="3" />
      <text class="t-xs t-on-info" x="591.5" y="229">B8</text>
      <rect class="n-ghost" x="605" y="216" width="23" height="26" rx="3" />

      <text class="t-xs t-b t-start" x="20" y="259">GPU 2</text>
      <rect class="n-ghost" x="80" y="246" width="23" height="26" rx="3" />
      <rect class="n-ghost" x="105" y="246" width="23" height="26" rx="3" />
      <rect class="n-tip" x="130" y="246" width="23" height="26" rx="3" />
      <text class="t-xs t-on-tip" x="141.5" y="259">F1</text>
      <rect class="n-tip" x="155" y="246" width="23" height="26" rx="3" />
      <text class="t-xs t-on-tip" x="166.5" y="259">F2</text>
      <rect class="n-ghost" x="180" y="246" width="23" height="26" rx="3" />
      <rect class="n-tip" x="205" y="246" width="23" height="26" rx="3" />
      <text class="t-xs t-on-tip" x="216.5" y="259">B1</text>
      <rect class="n-tip" x="230" y="246" width="23" height="26" rx="3" />
      <text class="t-xs t-on-tip" x="241.5" y="259">F3</text>
      <rect class="n-tip" x="255" y="246" width="23" height="26" rx="3" />
      <text class="t-xs t-on-tip" x="266.5" y="259">B2</text>
      <rect class="n-tip" x="280" y="246" width="23" height="26" rx="3" />
      <text class="t-xs t-on-tip" x="291.5" y="259">F4</text>
      <rect class="n-tip" x="305" y="246" width="23" height="26" rx="3" />
      <text class="t-xs t-on-tip" x="316.5" y="259">B3</text>
      <rect class="n-tip" x="330" y="246" width="23" height="26" rx="3" />
      <text class="t-xs t-on-tip" x="341.5" y="259">F5</text>
      <rect class="n-tip" x="355" y="246" width="23" height="26" rx="3" />
      <text class="t-xs t-on-tip" x="366.5" y="259">B4</text>
      <rect class="n-tip" x="380" y="246" width="23" height="26" rx="3" />
      <text class="t-xs t-on-tip" x="391.5" y="259">F6</text>
      <rect class="n-tip" x="405" y="246" width="23" height="26" rx="3" />
      <text class="t-xs t-on-tip" x="416.5" y="259">B5</text>
      <rect class="n-tip" x="430" y="246" width="23" height="26" rx="3" />
      <text class="t-xs t-on-tip" x="441.5" y="259">F7</text>
      <rect class="n-tip" x="455" y="246" width="23" height="26" rx="3" />
      <text class="t-xs t-on-tip" x="466.5" y="259">B6</text>
      <rect class="n-tip" x="480" y="246" width="23" height="26" rx="3" />
      <text class="t-xs t-on-tip" x="491.5" y="259">F8</text>
      <rect class="n-tip" x="505" y="246" width="23" height="26" rx="3" />
      <text class="t-xs t-on-tip" x="516.5" y="259">B7</text>
      <rect class="n-ghost" x="530" y="246" width="23" height="26" rx="3" />
      <rect class="n-tip" x="555" y="246" width="23" height="26" rx="3" />
      <text class="t-xs t-on-tip" x="566.5" y="259">B8</text>
      <rect class="n-ghost" x="580" y="246" width="23" height="26" rx="3" />
      <rect class="n-ghost" x="605" y="246" width="23" height="26" rx="3" />

      <text class="t-xs t-b t-start" x="20" y="289">GPU 3</text>
      <rect class="n-ghost" x="80" y="276" width="23" height="26" rx="3" />
      <rect class="n-ghost" x="105" y="276" width="23" height="26" rx="3" />
      <rect class="n-ghost" x="130" y="276" width="23" height="26" rx="3" />
      <rect class="n-warn" x="155" y="276" width="23" height="26" rx="3" />
      <text class="t-xs t-on-warn" x="166.5" y="289">F1</text>
      <rect class="n-warn" x="180" y="276" width="23" height="26" rx="3" />
      <text class="t-xs t-on-warn" x="191.5" y="289">B1</text>
      <rect class="n-warn" x="205" y="276" width="23" height="26" rx="3" />
      <text class="t-xs t-on-warn" x="216.5" y="289">F2</text>
      <rect class="n-warn" x="230" y="276" width="23" height="26" rx="3" />
      <text class="t-xs t-on-warn" x="241.5" y="289">B2</text>
      <rect class="n-warn" x="255" y="276" width="23" height="26" rx="3" />
      <text class="t-xs t-on-warn" x="266.5" y="289">F3</text>
      <rect class="n-warn" x="280" y="276" width="23" height="26" rx="3" />
      <text class="t-xs t-on-warn" x="291.5" y="289">B3</text>
      <rect class="n-warn" x="305" y="276" width="23" height="26" rx="3" />
      <text class="t-xs t-on-warn" x="316.5" y="289">F4</text>
      <rect class="n-warn" x="330" y="276" width="23" height="26" rx="3" />
      <text class="t-xs t-on-warn" x="341.5" y="289">B4</text>
      <rect class="n-warn" x="355" y="276" width="23" height="26" rx="3" />
      <text class="t-xs t-on-warn" x="366.5" y="289">F5</text>
      <rect class="n-warn" x="380" y="276" width="23" height="26" rx="3" />
      <text class="t-xs t-on-warn" x="391.5" y="289">B5</text>
      <rect class="n-warn" x="405" y="276" width="23" height="26" rx="3" />
      <text class="t-xs t-on-warn" x="416.5" y="289">F6</text>
      <rect class="n-warn" x="430" y="276" width="23" height="26" rx="3" />
      <text class="t-xs t-on-warn" x="441.5" y="289">B6</text>
      <rect class="n-warn" x="455" y="276" width="23" height="26" rx="3" />
      <text class="t-xs t-on-warn" x="466.5" y="289">F7</text>
      <rect class="n-warn" x="480" y="276" width="23" height="26" rx="3" />
      <text class="t-xs t-on-warn" x="491.5" y="289">B7</text>
      <rect class="n-warn" x="505" y="276" width="23" height="26" rx="3" />
      <text class="t-xs t-on-warn" x="516.5" y="289">F8</text>
      <rect class="n-warn" x="530" y="276" width="23" height="26" rx="3" />
      <text class="t-xs t-on-warn" x="541.5" y="289">B8</text>
      <rect class="n-ghost" x="555" y="276" width="23" height="26" rx="3" />
      <rect class="n-ghost" x="580" y="276" width="23" height="26" rx="3" />
      <rect class="n-ghost" x="605" y="276" width="23" height="26" rx="3" />

      <text class="t-xs t-muted" x="668" y="170">bellekte</text>
      <text class="t-sm t-b" x="668" y="199">en çok 4</text>
      <text class="t-sm t-b" x="668" y="229">en çok 3</text>
      <text class="t-sm t-b" x="668" y="259">en çok 2</text>
      <text class="t-sm t-b" x="668" y="289">en çok 1</text>
      <text class="t-sm" x="360" y="338">İki çizelgede de 88 hücrenin 24'ü boştur (%27); fark, bellekte bekleyen aktivasyon sayısındadır.</text>
    </svg>
  </DiagramFrame>
</template>
