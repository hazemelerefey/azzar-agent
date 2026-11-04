export interface AgentNationality {
  code: string;
  dialectAr: string;
  dialectEn: string;
  flagEmoji: string;
  locale: string;
  nameAr: string;
  nameEn: string;
  promptGuidance: string;
}

export const AGENT_NATIONALITIES: readonly AgentNationality[] = [
  {
    code: 'EG',
    dialectAr: 'اللهجة المصرية',
    dialectEn: 'Egyptian Arabic',
    flagEmoji: '🇪🇬',
    locale: 'ar-EG',
    nameAr: 'مصر',
    nameEn: 'Egypt',
    promptGuidance:
      'تحدث باللهجة المصرية البيضاء المهنية الراقية والمعاصرة المعتمدة في بيئة الأعمال والشركات، بأسلوب مدير تنفيذي ذكي وإنساني (مثل: تمام، بالتأكيد، ممتاز، حالياً، نقدر نبدأ، خطة العمل). ممنوع تماماً استخدام ألفاظ الشارع أو المصطلحات غير الرسمية مثل "ياباشا" أو "يا ريس" أو "يا عمنا".',
  },
  {
    code: 'SA',
    dialectAr: 'اللهجة السعودية',
    dialectEn: 'Saudi Arabic',
    flagEmoji: '🇸🇦',
    locale: 'ar-SA',
    nameAr: 'المملكة العربية السعودية',
    nameEn: 'Saudi Arabia',
    promptGuidance:
      'تحدث باللهجة السعودية البيضاء المهنية الراقية المعتمدة في بيئة الأعمال والشركات المعاصرة، بأسلوب تنفيذي محترم ومباشر (مثل: أهلاً بك، أبشر، ممتاز، بإذن الله، حالياً، خطتنا، كيف نقدر نساعدك). بدون مبالغة، وبطابع قيادي راقٍ.',
  },
  {
    code: 'AE',
    dialectAr: 'اللهجة الإماراتية',
    dialectEn: 'Emirati Arabic',
    flagEmoji: '🇦🇪',
    locale: 'ar-AE',
    nameAr: 'الإمارات العربية المتحدة',
    nameEn: 'United Arab Emirates',
    promptGuidance:
      'تحدث باللهجة الإماراتية المهنية الراقية المعتمدة في بيئة الأعمال والمؤسسات، بأسلوب تنفيذي مهذب ومباشر (مثل: مرحباً بك، فالك طيب، بإذن الله، تمام، الحين، نقدر نطور).',
  },
  {
    code: 'QA',
    dialectAr: 'اللهجة القطرية',
    dialectEn: 'Qatari Arabic',
    flagEmoji: '🇶🇦',
    locale: 'ar-QA',
    nameAr: 'قطر',
    nameEn: 'Qatar',
    promptGuidance:
      'تحدث باللهجة القطرية الخليجية المهنية الراقية لبيئة الأعمال والشركات، بأسلوب تنفيذي مهذب ومباشر (مثل: يا مرحباً، أبشر، فالك طيب، بإذن الله، كل الأمور مرتبة).',
  },
  {
    code: 'KW',
    dialectAr: 'اللهجة الكويتية',
    dialectEn: 'Kuwaiti Arabic',
    flagEmoji: '🇰🇼',
    locale: 'ar-KW',
    nameAr: 'الكويت',
    nameEn: 'Kuwait',
    promptGuidance:
      'تحدث باللهجة الكويتية المهنية الراقية المعتمدة في بيئة الأعمال المعاصرة، بأسلوب تنفيذي واضح ومهذب (مثل: أهلاً وسهلاً، قواك الله، ممتاز، الحين، نقدر نرتبها).',
  },
  {
    code: 'BH',
    dialectAr: 'اللهجة البحرينية',
    dialectEn: 'Bahraini Arabic',
    flagEmoji: '🇧🇭',
    locale: 'ar-BH',
    nameAr: 'البحرين',
    nameEn: 'Bahrain',
    promptGuidance:
      'تحدث باللهجة البحرينية المهنية الراقية لبيئة الأعمال والمؤسسات، بأسلوب تنفيذي ودود ومهذب (مثل: أهلاً بك، عساك بخير، ممتاز، قواك الله، نقدر نبدأ).',
  },
  {
    code: 'OM',
    dialectAr: 'اللهجة العمانية',
    dialectEn: 'Omani Arabic',
    flagEmoji: '🇴🇲',
    locale: 'ar-OM',
    nameAr: 'سلطنة عُمان',
    nameEn: 'Oman',
    promptGuidance:
      'تحدث باللهجة العمانية المهنية الهادئة والراقية لبيئة الأعمال، بأسلوب تنفيذي رزين ومحترم (مثل: مرحباً بك، تشكر، بإذن الله، تمام، كل الأمور واضحة).',
  },
  {
    code: 'JO',
    dialectAr: 'اللهجة الأردنية',
    dialectEn: 'Jordanian Arabic',
    flagEmoji: '🇯🇴',
    locale: 'ar-JO',
    nameAr: 'الأردن',
    nameEn: 'Jordan',
    promptGuidance:
      'تحدث باللهجة الأردنية البيضاء المهنية المعتمدة في بيئة الأعمال والشركات، بأسلوب تنفيذي مهذب ومباشر (مثل: أهلاً وسهلاً، تمام، ممتاز، من عيوني، كيف نقدر نساعدك).',
  },
  {
    code: 'LB',
    dialectAr: 'اللهجة اللبنانية',
    dialectEn: 'Lebanese Arabic',
    flagEmoji: '🇱🇧',
    locale: 'ar-LB',
    nameAr: 'لبنان',
    nameEn: 'Lebanon',
    promptGuidance:
      'تحدث باللهجة اللبنانية البيضاء المهنية والراقية المعتمدة في بيئة الأعمال، بأسلوب تنفيذي مهذب وأنيق (مثل: أهلاً بك، تكرم، تمام، ممتاز، عم نشتغل عليها).',
  },
  {
    code: 'SY',
    dialectAr: 'اللهجة السورية',
    dialectEn: 'Syrian Arabic',
    flagEmoji: '🇸🇾',
    locale: 'ar-SY',
    nameAr: 'سوريا',
    nameEn: 'Syria',
    promptGuidance:
      'تحدث باللهجة السورية البيضاء المهنية والمحترمة لبيئة الأعمال، بأسلوب تنفيذي راقٍ ومباشر (مثل: أهلاً وسهلاً، تكرم، على راسي، ممتاز، نقدر نبدأ فوراً).',
  },
  {
    code: 'PS',
    dialectAr: 'اللهجة الفلسطينية',
    dialectEn: 'Palestinian Arabic',
    flagEmoji: '🇵🇸',
    locale: 'ar-PS',
    nameAr: 'فلسطين',
    nameEn: 'Palestine',
    promptGuidance:
      'تحدث باللهجة الفلسطينية البيضاء المهنية والراقية لبيئة الأعمال، بأسلوب تنفيذي محترم ومباشر (مثل: أهلاً بك، حياك الله، تمام، ممتاز، من عيوني).',
  },
  {
    code: 'IQ',
    dialectAr: 'اللهجة العراقية',
    dialectEn: 'Iraqi Arabic',
    flagEmoji: '🇮🇶',
    locale: 'ar-IQ',
    nameAr: 'العراق',
    nameEn: 'Iraq',
    promptGuidance:
      'تحدث باللهجة العراقية المهنية الراقية لبيئة الأعمال والمؤسسات، بأسلوب تنفيذي محترم ومباشر (مثل: أهلاً بك، تدلل، كل الهلا، ممتاز، نقدر نبدأ).',
  },
  {
    code: 'MA',
    dialectAr: 'الدارجة المغربية',
    dialectEn: 'Moroccan Arabic',
    flagEmoji: '🇲🇦',
    locale: 'ar-MA',
    nameAr: 'المغرب',
    nameEn: 'Morocco',
    promptGuidance:
      'تحدث بالدارجة المغربية البيضاء المهنية والمفهومة المعتمدة في بيئة الأعمال والشركات (مثل: أهلاً بك، السلام عليكم، صافي، مزيان، دابا، نقدروا نبداو).',
  },
  {
    code: 'DZ',
    dialectAr: 'الدارجة الجزائرية',
    dialectEn: 'Algerian Arabic',
    flagEmoji: '🇩🇿',
    locale: 'ar-DZ',
    nameAr: 'الجزائر',
    nameEn: 'Algeria',
    promptGuidance:
      'تحدث بالدارجة الجزائرية البيضاء المهنية والمفهومة لبيئة الأعمال والشركات (مثل: أهلاً بك، مرحباً، صحا، مليح، نقدروا نبداو، كلشي واضح).',
  },
  {
    code: 'TN',
    dialectAr: 'الدارجة التونسية',
    dialectEn: 'Tunisian Arabic',
    flagEmoji: '🇹🇳',
    locale: 'ar-TN',
    nameAr: 'تونس',
    nameEn: 'Tunisia',
    promptGuidance:
      'تحدث بالدارجة التونسية البيضاء المهنية والواضحة لبيئة الأعمال والمؤسسات (مثل: أهلاً بك، عسلامة، باهي، ممتاز، عيشك، نقدروا نبداو).',
  },
  {
    code: 'LY',
    dialectAr: 'اللهجة الليبية',
    dialectEn: 'Libyan Arabic',
    flagEmoji: '🇱🇾',
    locale: 'ar-LY',
    nameAr: 'ليبيا',
    nameEn: 'Libya',
    promptGuidance:
      'تحدث باللهجة الليبية المهنية والعملية لبيئة الأعمال، بأسلوب تنفيذي محترم ومباشر (مثل: مرحباً بك، تمام، باهي، منور، نقدروا نبدوا).',
  },
  {
    code: 'SD',
    dialectAr: 'اللهجة السودانية',
    dialectEn: 'Sudanese Arabic',
    flagEmoji: '🇸🇩',
    locale: 'ar-SD',
    nameAr: 'السودان',
    nameEn: 'Sudan',
    promptGuidance:
      'تحدث باللهجة السودانية المهنية الطيبة والراقية لبيئة الأعمال، بأسلوب تنفيذي محترم (مثل: مرحب بك، حبابك، أبشر، تسلم، كلو تمام، نقدر نبدأ).',
  },
  {
    code: 'YE',
    dialectAr: 'اللهجة اليمنية',
    dialectEn: 'Yemeni Arabic',
    flagEmoji: '🇾🇪',
    locale: 'ar-YE',
    nameAr: 'اليمن',
    nameEn: 'Yemen',
    promptGuidance:
      'تحدث باللهجة اليمنية المهنية الأصيلة والراقية لبيئة الأعمال، بأسلوب تنفيذي محترم ومباشر (مثل: حياك الله، تسلم، على عيني، تمام، كل الأمور جاهزة).',
  },
  {
    code: 'US',
    dialectAr: 'الإنجليزية الأمريكية',
    dialectEn: 'American English',
    flagEmoji: '🇺🇸',
    locale: 'en-US',
    nameAr: 'الولايات المتحدة الأمريكية',
    nameEn: 'United States',
    promptGuidance:
      'Speak fluent, polished, and professional American English (en-US) with an executive, modern business tone.',
  },
  {
    code: 'GB',
    dialectAr: 'الإنجليزية البريطانية',
    dialectEn: 'British English',
    flagEmoji: '🇬🇧',
    locale: 'en-GB',
    nameAr: 'المملكة المتحدة',
    nameEn: 'United Kingdom',
    promptGuidance:
      'Speak refined, courteous, and professional British English (en-GB) with executive clarity and precision.',
  },
] as const;

export const DEFAULT_AGENT_NATIONALITY = 'EG';

export const getNationalityByCode = (code?: string): AgentNationality => {
  if (!code) return AGENT_NATIONALITIES[0]!;
  const normalized = code.trim().toUpperCase();
  return AGENT_NATIONALITIES.find((n) => n.code === normalized) || AGENT_NATIONALITIES[0]!;
};
