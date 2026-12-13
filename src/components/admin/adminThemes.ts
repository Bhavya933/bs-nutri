export type DashboardThemeKey = 'atelier' | 'sand' | 'midnight';

export interface DashboardThemeTokens {
  key: DashboardThemeKey;
  label: string;
  pageBg: string;
  headerBg: string;
  headerBorder: string;
  sidebarBg: string;
  sidebarBorder: string;
  cardBg: string;
  cardMutedBg: string;
  cardBorder: string;
  cardShadow: string;
  heroBg: string;
  heroText: string;
  heroSubtext: string;
  headingText: string;
  bodyText: string;
  mutedText: string;
  accentBg: string;
  accentHoverBg: string;
  accentText: string;
  accentSoftBg: string;
  accentSoftText: string;
  accentBorder: string;
  navActiveBg: string;
  navActiveText: string;
  navIdleText: string;
  inputBg: string;
  inputBorder: string;
  inputText: string;
  tableHeadBg: string;
  divider: string;
  modalBg: string;
  selectBg: string;
}

export const DASHBOARD_THEMES: Record<DashboardThemeKey, DashboardThemeTokens> = {
  atelier: {
    key: 'atelier',
    label: 'Botanical Light',
    pageBg: 'bg-[#F5F3EC] text-[#122620]',
    headerBg: 'bg-white/95 backdrop-blur-md',
    headerBorder: 'border-[#E5E0D4]',
    sidebarBg: 'bg-white',
    sidebarBorder: 'border-[#E5E0D4]',
    cardBg: 'bg-white',
    cardMutedBg: 'bg-[#F8F6F0]',
    cardBorder: 'border-[#E6E1D6]',
    cardShadow: 'shadow-[0_2px_12px_-4px_rgba(18,38,32,0.06)]',
    heroBg: 'bg-gradient-to-br from-[#00584B] via-[#066959] to-[#0E7A67]',
    heroText: 'text-white',
    heroSubtext: 'text-emerald-100/90',
    headingText: 'text-[#102923]',
    bodyText: 'text-[#2D443D]',
    mutedText: 'text-[#687A74]',
    accentBg: 'bg-[#00584B]',
    accentHoverBg: 'hover:bg-[#00443A]',
    accentText: 'text-white',
    accentSoftBg: 'bg-[#E6F3F0]',
    accentSoftText: 'text-[#00584B]',
    accentBorder: 'border-[#B9DCD4]',
    navActiveBg: 'bg-[#00584B]',
    navActiveText: 'text-white',
    navIdleText: 'text-[#526761] hover:bg-[#F3EFE6] hover:text-[#102923]',
    inputBg: 'bg-[#FAF8F4]',
    inputBorder: 'border-[#DDD7C9]',
    inputText: 'text-[#102923]',
    tableHeadBg: 'bg-[#F7F5EE]',
    divider: 'divide-[#ECE7DC]',
    modalBg: 'bg-white text-[#102923]',
    selectBg: 'bg-[#FAF8F4] text-[#102923]'
  },
  sand: {
    key: 'sand',
    label: 'Warm Amber',
    pageBg: 'bg-[#FBF6EE] text-[#2B2118]',
    headerBg: 'bg-[#FFFDF9]/95 backdrop-blur-md',
    headerBorder: 'border-[#EBDCCB]',
    sidebarBg: 'bg-[#FFFDF9]',
    sidebarBorder: 'border-[#EBDCCB]',
    cardBg: 'bg-[#FFFDF9]',
    cardMutedBg: 'bg-[#F7EFE2]',
    cardBorder: 'border-[#EBDCCB]',
    cardShadow: 'shadow-[0_2px_12px_-4px_rgba(88,53,22,0.08)]',
    heroBg: 'bg-gradient-to-br from-[#92400E] via-[#B45309] to-[#D97706]',
    heroText: 'text-white',
    heroSubtext: 'text-amber-100',
    headingText: 'text-[#2B1D10]',
    bodyText: 'text-[#4B3928]',
    mutedText: 'text-[#846D58]',
    accentBg: 'bg-[#B45309]',
    accentHoverBg: 'hover:bg-[#92400E]',
    accentText: 'text-white',
    accentSoftBg: 'bg-amber-100/80',
    accentSoftText: 'text-[#92400E]',
    accentBorder: 'border-amber-300',
    navActiveBg: 'bg-[#B45309]',
    navActiveText: 'text-white',
    navIdleText: 'text-[#6E5641] hover:bg-[#F5EBD9] hover:text-[#2B1D10]',
    inputBg: 'bg-[#FAF3E8]',
    inputBorder: 'border-[#E3D1BA]',
    inputText: 'text-[#2B1D10]',
    tableHeadBg: 'bg-[#F8F0E3]',
    divider: 'divide-[#EFE3D2]',
    modalBg: 'bg-[#FFFDF9] text-[#2B1D10]',
    selectBg: 'bg-[#FAF3E8] text-[#2B1D10]'
  },
  midnight: {
    key: 'midnight',
    label: 'Forest Dark',
    pageBg: 'bg-[#071F19] text-gray-100',
    headerBg: 'bg-[#002D22]',
    headerBorder: 'border-amber-400/20',
    sidebarBg: 'bg-[#00261D]',
    sidebarBorder: 'border-white/10',
    cardBg: 'bg-[#00261D]',
    cardMutedBg: 'bg-black/30',
    cardBorder: 'border-white/10',
    cardShadow: 'shadow-lg',
    heroBg: 'bg-gradient-to-r from-[#00382B] via-[#00483E] to-[#0D594C]',
    heroText: 'text-white',
    heroSubtext: 'text-gray-300',
    headingText: 'text-white',
    bodyText: 'text-gray-200',
    mutedText: 'text-gray-400',
    accentBg: 'bg-amber-400',
    accentHoverBg: 'hover:bg-amber-300',
    accentText: 'text-[#002D22]',
    accentSoftBg: 'bg-amber-400/15',
    accentSoftText: 'text-amber-300',
    accentBorder: 'border-amber-400/30',
    navActiveBg: 'bg-amber-400',
    navActiveText: 'text-[#002D22]',
    navIdleText: 'text-gray-400 hover:bg-white/5 hover:text-white',
    inputBg: 'bg-black/40',
    inputBorder: 'border-white/15',
    inputText: 'text-white',
    tableHeadBg: 'bg-[#00221B]',
    divider: 'divide-white/5',
    modalBg: 'bg-[#00261D] text-gray-100',
    selectBg: 'bg-[#001D16] text-white'
  }
};
