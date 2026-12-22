// @salmonui/notifications export surface: the exports map follows the package manifest and
// every entry exports the names its docs list.
import { describeExportSurface } from '../../core/tests/export-surface.ts';

describeExportSurface('@salmonui/notifications', {
  './message': ['Message', 'Alert', 'MessageErrorBoundary', 'AlertErrorBoundary'],
  './toast': ['Toaster', 'createToastQueue', 'toast', 'useToast'],
  './badge': ['Badge', 'BadgeRibbon'],
  './progress': ['Progress', 'Meter'],
  './spinner': ['Spinner'],
  './skeleton': ['Skeleton', 'SkeletonAvatar', 'SkeletonButton', 'SkeletonInput', 'SkeletonImage', 'SkeletonNode'],
});
