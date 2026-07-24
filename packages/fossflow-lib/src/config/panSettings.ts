export interface PanSettings {
  // Mouse pan options
  middleClickPan: boolean;
  rightClickPan: boolean;
  ctrlClickPan: boolean;
  altClickPan: boolean;
  emptyAreaClickPan: boolean;
  
  // Keyboard pan options
  arrowKeysPan: boolean;
  wasdPan: boolean;
  ijklPan: boolean;
  
  // Pan speed
  keyboardPanSpeed: number;
}

export const DEFAULT_PAN_SETTINGS: PanSettings = {
  // Mouse options — right button is the drag/pan (and this also suppresses the
  // right-click context menu). Left button stays a pure selector, so every
  // left-based pan trigger is off. Two-finger trackpad + wheel pan is handled
  // separately in the wheel handler (useInteractionManager).
  middleClickPan: false,
  rightClickPan: true,
  ctrlClickPan: false,
  altClickPan: false,
  emptyAreaClickPan: false,
  
  // Keyboard options
  arrowKeysPan: true,
  wasdPan: false,
  ijklPan: false,
  
  // Pan speed (pixels per key press)
  keyboardPanSpeed: 20
};