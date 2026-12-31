// Group related VS Code color IDs by UI role so both editions stay in sync.
export function workbench(p) {
  const colors = {};
  function paint(value, ids) {
    for (const id of ids.trim().split(/\s+/)) {
      if (Object.hasOwn(colors, id)) throw new Error('Repeated workbench color: ' + id);
      colors[id] = value;
    }
  }
  const tint = opacity => p.tint + opacity;

  // Window frame, Explorer and tabs
  paint(p.ink, `foreground activityBar.foreground sideBar.foreground sideBarTitle.foreground
    sideBarSectionHeader.foreground titleBar.activeForeground commandCenter.activeForeground
    tab.activeForeground tab.hoverForeground tab.selectedForeground panelTitle.activeForeground
    statusBar.foreground statusBar.noFolderForeground statusBar.debuggingForeground
    statusBarItem.hoverForeground breadcrumb.focusForeground breadcrumb.activeSelectionForeground`);
  paint(p.muted, `descriptionForeground icon.foreground activityBar.inactiveForeground titleBar.inactiveForeground
    commandCenter.foreground tab.inactiveForeground tab.unfocusedActiveForeground tab.unfocusedInactiveForeground
    breadcrumb.foreground panelTitle.inactiveForeground`);
  paint(p.quiet, 'disabledForeground');
  paint(p.rail, 'activityBar.background sideBarSectionHeader.background');
  paint(p.bar, `titleBar.activeBackground statusBar.background statusBar.noFolderBackground
    editorGroupHeader.tabsBackground panelSectionHeader.background`);
  paint(p.sidebar, 'sideBar.background titleBar.inactiveBackground editorGroup.emptyBackground welcomePage.background');
  paint(p.tab, 'tab.inactiveBackground tab.unfocusedInactiveBackground');
  paint(p.paper, 'tab.activeBackground tab.unfocusedActiveBackground tab.selectedBackground breadcrumb.background');
  paint(p.panel, 'panel.background tab.hoverBackground commandCenter.background');
  paint(p.hover, 'menubar.selectionBackground commandCenter.activeBackground activityBar.activeBackground');
  paint(p.active, 'statusBarItem.hoverBackground toolbar.hoverBackground');
  paint(tint('66'), 'toolbar.activeBackground statusBarItem.activeBackground');
  paint(p.debugBar, 'statusBar.debuggingBackground');
  paint(p.active, 'banner.background statusBarItem.prominentBackground');
  paint(p.ink, 'banner.foreground statusBarItem.prominentForeground statusBarItem.prominentHoverForeground');
  paint(p.accent, 'banner.iconForeground');
  paint(p.edge, 'statusBarItem.prominentHoverBackground');
  paint(p.border, `titleBar.border activityBar.border sideBar.border sideBarSectionHeader.border
    editorGroupHeader.tabsBorder editorGroup.border tab.border tab.lastPinnedBorder
    panel.border panelSection.border statusBar.border statusBar.noFolderBorder
    statusBar.debuggingBorder terminal.border`);
  paint(p.edge, 'commandCenter.border commandCenter.activeBorder');
  paint(p.focus, `activityBar.activeBorder tab.activeBorderTop tab.selectedBorderTop
    panelTitle.activeBorder terminal.tab.activeBorder tab.unfocusedActiveBorderTop focusBorder`);
  paint(p.accent, `textLink.foreground textBlockQuote.border textPreformat.foreground activityBarBadge.background
    badge.background progressBar.background statusBarItem.remoteBackground button.background
    extensionButton.prominentBackground checkbox.foreground list.highlightForeground
    pickerGroup.foreground menu.selectionForeground list.focusHighlightForeground`);
  paint(p.onAccent, `activityBarBadge.foreground statusBarItem.remoteForeground badge.foreground
    button.foreground extensionButton.prominentForeground`);
  paint(p.pressed, 'button.hoverBackground extensionButton.prominentHoverBackground textLink.activeForeground');
  paint(p.shadow, 'widget.shadow scrollbar.shadow');

  // Controls, lists, completion and search
  paint(p.input, `input.background dropdown.background checkbox.background menu.background
    quickInput.background editorSuggestWidget.background editorHoverWidget.background
    notifications.background breadcrumbPicker.background`);
  paint(p.panel, `dropdown.listBackground editorWidget.background notificationCenterHeader.background
    quickInputTitle.background textBlockQuote.background textCodeBlock.background
    settings.textInputBackground settings.dropdownBackground settings.numberInputBackground`);
  paint(p.ink, `input.foreground dropdown.foreground button.secondaryForeground quickInput.foreground
    menu.foreground notifications.foreground notificationCenterHeader.foreground editorWidget.foreground
    list.activeSelectionForeground list.inactiveSelectionForeground list.focusForeground list.hoverForeground
    quickInputList.focusForeground quickInputList.focusIconForeground editorSuggestWidget.foreground
    editorSuggestWidget.selectedForeground editorHoverWidget.foreground inputOption.activeForeground
    settings.textInputForeground settings.dropdownForeground settings.numberInputForeground`);
  paint(p.edge, `input.border dropdown.border checkbox.border menu.border editorWidget.border editorSuggestWidget.border
    editorHoverWidget.border widget.border notificationCenter.border notificationToast.border
    settings.textInputBorder settings.numberInputBorder settings.dropdownBorder`);
  paint(p.border, 'pickerGroup.border menu.separatorBackground notifications.border textSeparator.foreground tree.indentGuidesStroke');
  paint(p.quiet, 'input.placeholderForeground');
  paint(p.hover, 'list.hoverBackground list.inactiveSelectionBackground button.secondaryBackground settings.rowHoverBackground');
  paint(p.active, `list.activeSelectionBackground list.focusBackground quickInputList.focusBackground
    editorSuggestWidget.selectedBackground menu.selectionBackground button.secondaryHoverBackground
    inputOption.activeBackground settings.focusedRowBackground`);
  paint(p.pressed, 'editorSuggestWidget.highlightForeground');
  paint(p.focus, 'list.focusOutline inputOption.activeBorder');
  paint(tint('55'), 'list.dropBackground sideBar.dropBackground editorGroup.dropBackground');
  paint(p.muted + '32', 'scrollbarSlider.background minimapSlider.background');
  paint(p.muted + '50', 'scrollbarSlider.hoverBackground minimapSlider.hoverBackground');
  paint(p.muted + '70', 'scrollbarSlider.activeBackground minimapSlider.activeBackground');

  // Code, selection, guides and navigation
  paint(p.paper, 'editor.background editorCursor.background editorStickyScroll.background');
  // Only the backing surfaces are clear. Keep the numbers, breakpoint glyphs,
  // selection markers and the minimap's own foreground at their normal contrast.
  paint(p.paper + '00', 'editorGutter.background minimap.background');
  paint(p.ink, 'editor.foreground editorLineNumber.activeForeground');
  paint(p.accent, 'editorCursor.foreground editorLink.activeForeground editorBracketMatch.border');
  paint(p.lineNumber, 'editorLineNumber.foreground');
  paint(p.quiet, 'editorCodeLens.foreground editorInlayHint.foreground editorGhostText.foreground editor.placeholder.foreground');
  paint(p.line, 'editor.lineHighlightBackground editorStickyScrollHover.background');
  paint(p.hover, 'editorInlayHint.background');
  paint(p.border, 'editorIndentGuide.background1 editorRuler.foreground editorStickyScroll.border editorOverviewRuler.border');
  paint(p.edge, 'editorWhitespace.foreground');
  paint(p.focus, 'editorIndentGuide.activeBackground1');
  paint(tint('5A'), 'editor.selectionBackground selection.background terminal.selectionBackground minimap.selectionHighlight');
  paint(tint('36'), 'editor.inactiveSelectionBackground terminal.inactiveSelectionBackground editor.wordHighlightStrongBackground');
  paint(tint('29'), `editor.selectionHighlightBackground editor.wordHighlightBackground editor.wordHighlightTextBackground
    editor.hoverHighlightBackground editor.rangeHighlightBackground editor.foldBackground
    editor.findRangeHighlightBackground editorBracketMatch.background`);
  paint(p.match + '6B', 'editor.findMatchBackground terminal.findMatchBackground');
  paint(p.match + '3D', 'editor.findMatchHighlightBackground terminal.findMatchHighlightBackground peekViewEditor.matchHighlightBackground peekViewResult.matchHighlightBackground');
  paint(p.warn, 'editor.findMatchBorder terminal.findMatchBorder');
  paint(p.accent, 'peekView.border');
  paint(p.panel, 'peekViewEditor.background peekViewResult.background');
  paint(p.bar, 'peekViewTitle.background');
  paint(p.ink, 'peekViewTitleLabel.foreground peekViewResult.fileForeground peekViewResult.selectionForeground');
  paint(p.muted, 'peekViewResult.lineForeground peekViewTitleDescription.foreground');
  paint(p.active, 'peekViewResult.selectionBackground');
  [p.fn, p.escape, p.keyword, p.typeName, p.constant, p.property].forEach((ink, i) => {
    paint(ink, 'editorBracketHighlight.foreground' + (i + 1));
    paint(ink + '40', 'editorBracketPairGuide.background' + (i + 1));
    paint(ink + 'A0', 'editorBracketPairGuide.activeBackground' + (i + 1));
  });

  // Diagnostics, source control and debugging
  paint(p.bad, `errorForeground editorError.foreground editorBracketHighlight.unexpectedBracket.foreground
    notificationsErrorIcon.foreground list.errorForeground gitDecoration.deletedResourceForeground
    gitDecoration.stageDeletedResourceForeground editorGutter.deletedBackground debugIcon.breakpointForeground
    debugIcon.stopForeground debugConsole.errorForeground testing.iconFailed testing.iconErrored`);
  paint(p.warn, `editorWarning.foreground notificationsWarningIcon.foreground list.warningForeground
    gitDecoration.conflictingResourceForeground debugConsole.warningForeground`);
  paint(p.info, `editorInfo.foreground notificationsInfoIcon.foreground editorGutter.modifiedBackground
    gitDecoration.modifiedResourceForeground gitDecoration.stageModifiedResourceForeground debugConsole.infoForeground
    debugIcon.stepIntoForeground debugIcon.stepOutForeground debugIcon.stepOverForeground`);
  paint(p.good, `editorGutter.addedBackground gitDecoration.addedResourceForeground gitDecoration.untrackedResourceForeground
    debugIcon.startForeground debugIcon.continueForeground debugIcon.restartForeground testing.iconPassed`);
  paint(p.quiet, 'gitDecoration.ignoredResourceForeground');
  paint(p.good + '15', 'diffEditor.insertedLineBackground');
  paint(p.good + '33', 'diffEditor.insertedTextBackground');
  paint(p.bad + '13', 'diffEditor.removedLineBackground');
  paint(p.bad + '30', 'diffEditor.removedTextBackground');
  paint(p.execution + 'D9', 'editor.stackFrameHighlightBackground editor.focusedStackFrameHighlightBackground');
  paint(p.breakpoint, 'editor.inlineValuesBackground');
  paint(p.keyword, 'editor.inlineValuesForeground debugTokenExpression.name debugTokenExpression.boolean');
  paint(p.typeName, 'debugTokenExpression.type');
  paint(p.constant, 'debugTokenExpression.number');
  paint(p.string, 'debugTokenExpression.string');
  paint(p.ink, 'debugTokenExpression.value');
  paint(p.panel, 'debugToolBar.background');
  paint(p.edge, 'debugToolBar.border');

  // Terminal, including both halves of the ANSI palette.
  paint(p.paper, 'terminal.background terminalCursor.background');
  paint(p.ink, 'terminal.foreground');
  paint(p.accent, 'terminalCursor.foreground');
  const ansi = ['Black', 'Red', 'Green', 'Yellow', 'Blue', 'Magenta', 'Cyan', 'White'];
  ansi.forEach((name, i) => {
    paint(p.ansi[i], 'terminal.ansi' + name);
    paint(p.ansi[i + 8], 'terminal.ansiBright' + name);
  });

  return colors;
}
