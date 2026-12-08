import { StyleSheet } from 'react-native';
import { colors, ui } from '../../shared/ui';
import { nurseColors } from '../nurse/nurseStyles';

export const preventionMetrics = {
  compactHeight: 575,
  fallbackHeight: 488,
  fallbackWidth: 340,
  fallbackFontScale: 1.15,
};

export const preventionStyles = StyleSheet.create({
  screen: { flex: 1, minHeight: 0, backgroundColor: colors.card },
  content: { paddingHorizontal: 18, paddingTop: 8, paddingBottom: 8, gap: 12 },
  compact: { paddingHorizontal: 15, paddingTop: 4, paddingBottom: 4, gap: 7 },
  title: {
    color: nurseColors.red,
    fontSize: 28,
    lineHeight: 33,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  titleCompact: { fontSize: 25, lineHeight: 29 },
  nurseCard: { backgroundColor: nurseColors.deep, borderRadius: 14, padding: 14, gap: 8 },
  nurseCardCompact: { padding: 10, gap: 5 },
  emblem: {
    width: 58,
    minHeight: 54,
    borderRightWidth: 1,
    borderColor: '#ffffff80',
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  emblemCompact: { width: 46, minHeight: 42 },
  nurseTitle: { color: colors.card, fontWeight: '700', fontSize: 21, lineHeight: 25 },
  nurseTitleCompact: { fontSize: 18, lineHeight: 22 },
  nurseCopy: { color: colors.card, fontSize: 13, lineHeight: 17 },
  cta: {
    ...ui.row,
    ...ui.button,
    backgroundColor: colors.card,
    borderRadius: 9,
    paddingHorizontal: 9,
  },
  ctaText: { color: nurseColors.deep, fontWeight: '700', textAlign: 'center', fontSize: 14 },
  serviceStatus: { color: colors.card, fontSize: 11, lineHeight: 15 },
  group: { gap: 6 },
  groupCompact: { gap: 4 },
  groupTitle: {
    color: nurseColors.red,
    fontSize: 21,
    lineHeight: 25,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  groupTitleCompact: { fontSize: 19, lineHeight: 23 },
  resource: {
    ...ui.row,
    ...ui.button,
    backgroundColor: nurseColors.tile,
    borderRadius: 10,
    paddingHorizontal: 11,
    paddingVertical: 5,
    gap: 10,
  },
  resourceTitle: { fontSize: 15, lineHeight: 20, fontWeight: '700' },
  unread: { color: colors.card, fontWeight: '700', fontSize: 12 },
});
