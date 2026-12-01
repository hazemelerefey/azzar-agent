/** Shared formatters for the AzzarDesign screens: Arabic-Indic digits in AR. */
export const dg = (s: string | number, ar: boolean): string => {
  const str = String(s);
  if (!ar) return str;
  return str
    .replaceAll(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d])
    .replaceAll('.', '٫')
    .replaceAll('%', '٪');
};

export const egp = (v: number, ar: boolean): string =>
  `${dg(v.toFixed(2), ar)} ${ar ? 'ج.م' : 'EGP'}`;
