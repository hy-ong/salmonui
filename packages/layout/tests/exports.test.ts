// @salmonui/layout export surface: the exports map follows the package manifest and
// every entry exports the names its docs list.
import { describeExportSurface } from '../../core/tests/export-surface.ts';

describeExportSurface('@salmonui/layout', {
  './container': ['Container'],
  './page-layout': ['PageLayout', 'PageHeader', 'PageContent', 'PageFooter'],
  './stack': ['Stack', 'StackItem'],
  './compact': ['Compact', 'CompactAddon'],
  './grid': ['Grid', 'GridItem'],
  './empty-state': ['EmptyState'],
  './section': ['Section'],
  './table': ['Table'],
  './splitter': ['Splitter', 'SplitterPane'],
  './card': ['Card', 'CardHeader', 'CardTitle', 'CardDescription', 'CardBody', 'CardMedia', 'CardGrid', 'CardGridItem', 'CardActions', 'CardSeparator'],
  './avatar': ['Avatar', 'AvatarGroup'],
  './timeline': ['Timeline', 'TimelineItem'],
  './list': ['List', 'ListItem', 'ListItemMeta'],
  './divider': ['Divider'],
  './descriptions': ['Descriptions'],
  './statistic': ['Statistic', 'StatisticTimer'],
  './typography': ['Text', 'Title', 'Paragraph', 'Link'],
  './dashboard-layout': ['DashboardLayout', 'DashboardLayoutPanel'],
  './image': ['Image', 'ImagePreviewGroup'],
  './result': ['Result'],
  './watermark': ['Watermark'],
  './masonry': ['Masonry', 'MasonryItem'],
  './use-breakpoint': ['useBreakpoint'],
  './affix': ['Affix'],
  './border-beam': ['BorderBeam'],
});
