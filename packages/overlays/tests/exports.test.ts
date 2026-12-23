// @salmonui/overlays export surface: the exports map follows the package manifest and
// every entry exports the names its docs list.
import { describeExportSurface } from '../../core/tests/export-surface.ts';

describeExportSurface('@salmonui/overlays', {
  './app': ['AppProvider'],
  './dialog': ['Dialog', 'DialogTrigger', 'DialogTitle', 'DialogDescription', 'DialogBody', 'DialogFooter', 'DialogSpacer', 'DialogClose', 'AlertDialog', 'DialogProvider', 'useConfirm', 'useAlert', 'useDialogs', 'dialog'],
  './drawer': ['Drawer', 'DrawerTrigger', 'DrawerTitle', 'DrawerDescription', 'DrawerBody', 'DrawerFooter', 'DrawerSpacer', 'DrawerClose'],
  './popconfirm': ['Popconfirm'],
  './popover': ['Popover', 'PopoverTrigger', 'PopoverContent', 'PopoverTitle', 'PopoverDescription', 'PopoverClose'],
  './tooltip': ['Tooltip', 'TooltipProvider'],
  './tour': ['Tour', 'TOUR_DEFAULT_LOCALE_TEXT'],
});
