# Fonts

`noto-sans-sinhala.woff2`: Noto Sans Sinhala (variable weight 100–900), the "sinhala" subset served
by Google Fonts. Copyright 2022 The Noto Project Authors. Licensed under the SIL Open Font License,
Version 1.1: https://openfontlicense.org

It is loaded in `src/app/[locale]/layout.tsx` with next/font/local, which is what lets it add
`size-adjust` and `unicode-range` so Sinhala sits at the same visual size as Plus Jakarta Sans.
