//=============================================================================
/*:
 * @plugindesc v1.2.0 Displays Basic Stats, Element Resistances and
 * Inflictable Negative States in the Equipment Scene.
 * @author Toby Yasha, Yanfly, 咸鱼鱼糕
 *
 * @param Localization
 * @text Localization
 * @type struct<LocalizationPreset>
 * @desc Editable display-text preset. Defaults to English labels.
 * @default {"HitRate":"Hit Rate","CritRate":"Crit Rate","Evasion":"Evasion","MEvasion":"M. Evasion","Resistance":"Resistance","MResistance":"M. Resistance","PrevPage":"Prev Page","NextPage":"Next Page","Inflicts":"Inflicts","SortHintOn":"[S] Auto Sort Changes: ON","SortHintOff":"[S] Auto Sort Changes: OFF"}
 *
 * @help
 *
 * This plugin is used to display Basic Stats, Element Resistances and icons
 * for negative states that the actor can inflict with its equipment.
 *
 * A KEY
 * D KEY
 * LEFT ARROW KEY
 * RIGHT ARROW KEY
 *
 * S KEY toggles automatic sorting of changed rows
 *
 * Must be placed below YEP_ItemCore
 * Must be placed below YEP_EquipCore
 * This plugin can replace TY_RemoveLuck_YEP_EquipCore
 *
 * ============================================================================
 * Changelog
 * ============================================================================
 * Version 1.2.0: [12/25/2026]
 * - Added a auto sort changes toggle that auto-sorts changed stats first.
 * - Added an Inflicts row for attack-applied negative states.
 *
 * Version 1.1.1: [4/25/2025]
 * - Changed "Hit Rate" display from "value - 1" to "value"
 *   - This means the starting "Hit Rate" will be
 *     shown as 97% instead of -3%.
 * - Added failsafe in case failing to retrieve stat name.
 *
 * Version 1.1.0: [4/24/2025]
 * - Added a new page section for the following stats:
 *   - Hit Rate
 *   - Crit Rate
 *   - Evasion
 *   - M. Evasion
 *   - Resistance
 *   - M. Resistance
 * - Increased the maximum width for values.
 *   - Previously values such as "-50%" would be squashed.
 *   - Now the only values that get squashed are "-100%".
 * - Page contents wrap around when pressing LEFT / RIGHT
 *
 * Version 1.0.1:
 * - Mod should now work even without editing the plugins.js file.
 *
 */

/*~struct~LocalizationPreset:
 * @param HitRate
 * @text Hit Rate
 * @desc Display name for Hit Rate.
 * @default Hit Rate
 *
 * @param CritRate
 * @text Crit Rate
 * @desc Display name for Crit Rate.
 * @default Crit Rate
 *
 * @param Evasion
 * @text Evasion
 * @desc Display name for Evasion.
 * @default Evasion
 *
 * @param MEvasion
 * @text M. Evasion
 * @desc Display name for M. Evasion.
 * @default M. Evasion
 *
 * @param Resistance
 * @text Resistance
 * @desc Display name for Resistance.
 * @default Resistance
 *
 * @param MResistance
 * @text M. Resistance
 * @desc Display name for M. Resistance.
 * @default M. Resistance
 *
 * @param PrevPage
 * @text Prev Page
 * @desc Text for moving to the previous page.
 * @default Prev Page
 *
 * @param NextPage
 * @text Next Page
 * @desc Text for moving to the next page.
 * @default Next Page
 *
 * @param Inflicts
 * @text Inflicts
 * @desc Label for negative states applied by attacks.
 * @default Inflicts
 *
 * @param SortHintOn
 * @text Sort Hint (ON)
 * @desc Full hint text shown while selecting equipment with auto-sort enabled.
 * @default [S] Auto Sort Changes: ON
 *
 * @param SortHintOff
 * @text Sort Hint (OFF)
 * @desc Full hint text shown while selecting equipment with auto-sort disabled.
 * @default [S] Auto Sort Changes: OFF
 */

var TY = TY || {};
TY.detailedEquip = TY.detailedEquip || {};

var Imported = Imported || {};
Imported.TY_DetailedEquip = true;

(function (_) {
  //==========================================================
  // Constants -- Do not edit these values
  //==========================================================

  _.STAT_TYPE_PARAM = "param";
  _.STAT_TYPE_XPARAM = "xparam";
  _.STAT_TYPE_SPARAM = "sparam";
  _.STAT_TYPE_ELEMENT = "element";

  _.PAGE_TYPE_BASIC = "basic";
  _.PAGE_TYPE_RESIST = "resist";
  _.PAGE_TYPE_COMPLEX = "complex";

  //==========================================================
  // Parameters -- You can edit these values
  //==========================================================

  // These parameters determine what stats appear

  // BODY, MIND, ATTACK, M.ATTACK, AGILITY
  _.statIdsParam = [0, 1, 2, 4, 6];

  // HIT RATE, CRIT RATE, PHY EVASION, MAG EVASION
  _.statIdsXparam = [0, 2, 1, 4];

  // PHY DAMAGE RATE, MAG DAMAGE RATE
  _.statIdsSparam = [6, 7];

  // BLUNT, SLASH, PIERCE, FIRE, OTHERWORDLY
  _.statIdsElement = [1, 2, 3, 4, 6];

  _.pageOrder = [_.PAGE_TYPE_BASIC, _.PAGE_TYPE_RESIST, _.PAGE_TYPE_COMPLEX];

  _.leftArrowSymbol = "\u2190";

  _.rightArrowSymbol = "\u2192";

  _.minStatusIconSize = 12;
  _.statusArrowGap = 6;
  _.statusLabelGap = 10;

  _.autoSortRows = true;
  _.sortToggleKeyCode = 83;
  _.comparePadding = 8;
  _.compareLineHeight = 36;
  _.sortHintHeight = 20;
  _.sortHintFontSize = 16;

  // Runtime fallback when the plugin parameter is missing or a field is empty.
  var DEFAULT_LOCALIZATION = {
    HitRate: "Hit Rate",
    CritRate: "Crit Rate",
    Evasion: "Evasion",
    MEvasion: "M. Evasion",
    Resistance: "Resistance",
    MResistance: "M. Resistance",
    PrevPage: "Prev Page",
    NextPage: "Next Page",
    Inflicts: "Inflicts",
    SortHintOn: "[S] Auto Sort Changes: ON",
    SortHintOff: "[S] Auto Sort Changes: OFF",
  };

  // Accept presets saved while the label was named OnHitDebuffs.
  var LEGACY_LOCALIZATION_KEYS = {
    Inflicts: "OnHitDebuffs",
  };

  var localizationParams = PluginManager.parameters("TY_DetailedEquip") || {};
  var localizationPreset = {};
  try {
    var rawLocalizationPreset = localizationParams["Localization"] || "";
    if (rawLocalizationPreset) {
      var parsedLocalizationPreset =
        typeof rawLocalizationPreset === "string"
          ? JSON.parse(rawLocalizationPreset)
          : rawLocalizationPreset;
      if (
        parsedLocalizationPreset &&
        typeof parsedLocalizationPreset === "object"
      ) {
        localizationPreset = parsedLocalizationPreset;
      }
    }
  } catch (e) {
    localizationPreset = {};
  }

  var hasLocalizedText = function (value) {
    return value !== undefined && value !== null && String(value).trim() !== "";
  };

  var localizedText = function (key) {
    var value = localizationPreset[key];
    var legacyKey = LEGACY_LOCALIZATION_KEYS[key];
    if (!hasLocalizedText(value) && legacyKey) {
      value = localizationPreset[legacyKey];
    }
    if (!hasLocalizedText(value)) {
      return DEFAULT_LOCALIZATION[key];
    }
    return String(value);
  };
  _.statNamesXparam = {
    0: localizedText("HitRate"),
    2: localizedText("CritRate"),
    1: localizedText("Evasion"),
    4: localizedText("MEvasion"),
  };
  _.statNamesSparam = {
    6: localizedText("Resistance"),
    7: localizedText("MResistance"),
  };
  _.prevPageText = localizedText("PrevPage");
  _.nextPageText = localizedText("NextPage");
  _.negativeStatesText = localizedText("Inflicts");
  _.sortHintOn = localizedText("SortHintOn");
  _.sortHintOff = localizedText("SortHintOff");
  _.localizationPreset = localizationPreset;

  //==========================================================
  // Window_StatCompare
  //==========================================================

  Window_StatCompare.PAGE_DIRECTION_LEFT = "left";
  Window_StatCompare.PAGE_DIRECTION_RIGHT = "right";

  const TY_Window_StatCompare_initialize =
    Window_StatCompare.prototype.initialize;
  Window_StatCompare.prototype.initialize = function (wx, wy, ww, wh) {
    this._lineIndex = 0;
    this._arrowWidth = 0;
    this._paramNameWidth = 0;
    this._paramValueWidth = 0;
    this._pageType = _.pageOrder[0];
    this._pageBeforePreview = null;
    this._inPreviewSession = false;
    TY_Window_StatCompare_initialize.call(this, wx, wy, ww, wh);
  };

  Window_StatCompare.prototype.lineHeight = function () {
    return _.compareLineHeight;
  };

  Window_StatCompare.prototype.standardPadding = function () {
    return _.comparePadding;
  };

  Window_StatCompare.prototype.getSortHintText = function () {
    return _.autoSortRows ? _.sortHintOn : _.sortHintOff;
  };

  Window_StatCompare.prototype.getSortHintOffset = function () {
    return _.sortHintHeight;
  };

  Window_StatCompare.prototype.drawSortHint = function () {
    var text = this.getSortHintText();
    this.resetFontSettings();
    this.contents.fontSize = _.sortHintFontSize;
    this.changeTextColor(this.systemColor());
    this.contents.drawText(
      text,
      this.textPadding(),
      0,
      this.contents.width - this.textPadding() * 2,
      _.sortHintHeight,
      "left",
    );
    this.resetFontSettings();
  };

  Window_StatCompare.prototype.toggleAutoSort = function () {
    _.autoSortRows = !_.autoSortRows;
    if (_.autoSortRows) this._pageType = _.pageOrder[0];
    this.refresh();
  };

  Window_StatCompare.prototype.isSelectionActive = function () {
    if (!this._inPreviewSession || !this._tempActor) return false;
    var scene = SceneManager._scene;
    if (!scene) return false;
    if (scene instanceof Scene_Battle) {
      return !!(scene._equipItemWindow && scene._equipItemWindow.active);
    }
    return !!(scene._itemWindow && scene._itemWindow.active);
  };

  Window_StatCompare.prototype.beginPreviewSession = function () {
    if (this._inPreviewSession) return;
    this._pageBeforePreview = this._pageType;
    this._inPreviewSession = true;
    this._pageType = _.pageOrder[0];
  };

  Window_StatCompare.prototype.endPreviewSession = function (restorePage) {
    if (!this._inPreviewSession) return false;
    var savedPage = this._pageBeforePreview;
    this._inPreviewSession = false;
    this._pageBeforePreview = null;
    if (!restorePage) return false;

    var pageType =
      _.pageOrder.indexOf(savedPage) >= 0 ? savedPage : _.pageOrder[0];
    if (pageType === this._pageType) return false;

    this._pageType = pageType;
    this.createWidths();
    return true;
  };

  Window_StatCompare.prototype.setTempActor = function (tempActor) {
    if (this._tempActor === tempActor) {
      if (tempActor === null && this._inPreviewSession) {
        this.endPreviewSession(true);
        this.refresh();
      }
      return;
    }

    var wasPreviewing = !!this._tempActor;
    this._tempActor = tempActor;
    if (tempActor) {
      this.beginPreviewSession();
    } else if (wasPreviewing && this._inPreviewSession) {
      this.endPreviewSession(true);
    }
    this.refresh();
  };

  Window_StatCompare.prototype.changePage = function (direction) {
    if (Window_StatCompare.PAGE_DIRECTION_LEFT === direction) {
      this.changeLeftPage();
    } else {
      this.changeRightPage();
    }

    this.createWidths();
    this.refresh();
  };

  Window_StatCompare.prototype.changeLeftPage = function () {
    const lastIndex = _.pageOrder.length - 1;
    const currentIndex = _.pageOrder.indexOf(this._pageType);
    const newIndex = currentIndex - 1;

    if (newIndex < 0) {
      this._pageType = _.pageOrder[lastIndex];
    } else {
      this._pageType = _.pageOrder[newIndex];
    }
  };

  Window_StatCompare.prototype.changeRightPage = function () {
    const lastIndex = _.pageOrder.length - 1;
    const currentIndex = _.pageOrder.indexOf(this._pageType);
    const newIndex = currentIndex + 1;

    if (newIndex > lastIndex) {
      this._pageType = _.pageOrder[0];
    } else {
      this._pageType = _.pageOrder[newIndex];
    }
  };

  Window_StatCompare.prototype.getPageStatTypes = function (pageType) {
    var targetPageType =
      pageType === undefined || pageType === null ? this._pageType : pageType;
    switch (targetPageType) {
      case _.PAGE_TYPE_BASIC:
        return [_.STAT_TYPE_PARAM];
      case _.PAGE_TYPE_RESIST:
        return [_.STAT_TYPE_ELEMENT];
      case _.PAGE_TYPE_COMPLEX:
        return [_.STAT_TYPE_XPARAM, _.STAT_TYPE_SPARAM];
      default:
        return [];
    }
  };

  Window_StatCompare.prototype.getStatIds = function (statType) {
    switch (statType) {
      case _.STAT_TYPE_PARAM:
        return _.statIdsParam;
      case _.STAT_TYPE_XPARAM:
        return _.statIdsXparam;
      case _.STAT_TYPE_SPARAM:
        return _.statIdsSparam;
      case _.STAT_TYPE_ELEMENT:
        return _.statIdsElement;
      default:
        return [];
    }
  };

  Window_StatCompare.prototype.getStatName = function (statType, statId) {
    let text = null;

    switch (statType) {
      case _.STAT_TYPE_PARAM:
        text = TextManager.param(statId);
        break;
      case _.STAT_TYPE_XPARAM:
        text = _.statNamesXparam[statId];
        break;
      case _.STAT_TYPE_SPARAM:
        text = _.statNamesSparam[statId];
        break;
      case _.STAT_TYPE_ELEMENT:
        text = $dataSystem.elements[statId];
        break;
    }

    return text ?? "";
  };

  Window_StatCompare.prototype.getRawStatValue = function (
    actor,
    statType,
    statId,
  ) {
    switch (statType) {
      case _.STAT_TYPE_PARAM:
        return actor.param(statId);
      case _.STAT_TYPE_XPARAM:
        return actor.xparam(statId);
      case _.STAT_TYPE_SPARAM:
        return actor.sparam(statId);
      case _.STAT_TYPE_ELEMENT:
        return actor.elementRate(statId);
      default:
        return 0;
    }
  };

  Window_StatCompare.prototype.getRawStatValue = function (
    actor,
    statType,
    statId,
  ) {
    switch (statType) {
      case _.STAT_TYPE_PARAM:
        return actor.param(statId);
      case _.STAT_TYPE_XPARAM:
        return actor.xparam(statId);
      case _.STAT_TYPE_SPARAM:
        return actor.sparam(statId);
      case _.STAT_TYPE_ELEMENT:
        return actor.elementRate(statId);
      default:
        return 0;
    }
  };

  Window_StatCompare.prototype.getStatValue = function (
    statType,
    statId,
    tempActor,
  ) {
    const actor = tempActor ? this._tempActor : this._actor;
    return this.getRawStatValue(actor, statType, statId);
  };

  Window_StatCompare.prototype.getFormattedStatValue = function (
    actor,
    statType,
    statId,
  ) {
    var value = this.getRawStatValue(actor, statType, statId);

    if (this.needsFormattedValue(statType)) {
      value = this.formatStatValue(statType, statId, value);
    }

    return value;
  };

  Window_StatCompare.prototype.getOldStatValue = function (statType, statId) {
    return this.getFormattedStatValue(this._actor, statType, statId);
  };

  Window_StatCompare.prototype.getNewStatValue = function (statType, statId) {
    return this.getFormattedStatValue(this._tempActor, statType, statId);
  };

  Window_StatCompare.prototype.needsFormattedValue = function (statType) {
    return _.STAT_TYPE_PARAM !== statType;
  };

  Window_StatCompare.prototype.getFormatBaseValue = function (
    statType,
    statId,
    value,
  ) {
    if (_.STAT_TYPE_SPARAM === statType || _.STAT_TYPE_ELEMENT === statType) {
      return 1 - value;
    } else {
      return value;
    }
  };

  Window_StatCompare.prototype.formatStatValue = function (
    statType,
    statId,
    value,
  ) {
    const baseValue = this.getFormatBaseValue(statType, statId, value);
    const percentValue = baseValue * 100;
    return Math.round(percentValue.toFixed(2));
  };

  Window_StatCompare.prototype.getValueSymbol = function (statType) {
    return this.needsFormattedValue(statType) ? "%" : "";
  };

  Window_StatCompare.prototype.createWidths = function () {
    this.updateArrowSymbolWidth();
    this.updateStatValueWidth();
    this.refreshStatNameWidth();
  };

  Window_StatCompare.prototype.updateArrowSymbolWidth = function () {
    const symbolWidth = this.textWidth(_.leftArrowSymbol);
    const padding = this.textWidth(" ");
    this._arrowWidth = symbolWidth + padding;
  };

  Window_StatCompare.prototype.updateStatValueWidth = function () {
    // This basically fits both a negative sign and percent symbol
    this._paramValueWidth = this.textWidth("00000");
  };

  Window_StatCompare.prototype.getAllStatTypes = function () {
    var statTypes = [];
    for (var i = 0; i < _.pageOrder.length; i++) {
      var pageTypes = this.getPageStatTypes(_.pageOrder[i]);
      for (var j = 0; j < pageTypes.length; j++) {
        if (statTypes.indexOf(pageTypes[j]) < 0) {
          statTypes.push(pageTypes[j]);
        }
      }
    }
    return statTypes;
  };

  Window_StatCompare.prototype.refreshStatNameWidth = function () {
    const statTypes = this.getAllStatTypes();

    this._paramNameWidth = 0;

    for (const statType of statTypes) {
      this.updateStatNameWidth(statType);
    }
  };

  Window_StatCompare.prototype.updateStatNameWidth = function (statType) {
    const statIds = this.getStatIds(statType);
    for (const statId of statIds) {
      const statName = this.getStatName(statType, statId);
      const nameWidth = this.textWidth(statName);
      this._paramNameWidth = Math.max(nameWidth, this._paramNameWidth);
    }
  };

  Window_StatCompare.prototype.refresh = function () {
    this.contents.clear();
    if (this._actor) {
      this.drawPageContents();
      this.drawPageIndicators();
    }
  };

  Window_StatCompare.prototype.drawPageContents = function () {
    this._lineIndex = 0;
    if (this.isSelectionActive()) this.drawSortHint();

    var rows = this.getDisplayedPageRows();
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      if (row.kind === "status") {
        this.drawInflictableNegativeStates(row.stateEntries);
      } else {
        var y = this.getRowY(this._lineIndex);
        this.drawStat(0, y, row.statType, row.statId);
        this._lineIndex++;
      }
    }
  };

  Window_StatCompare.prototype.getPageStatEntries = function (pageType) {
    var entries = [];
    var statTypes = this.getPageStatTypes(pageType);
    for (var i = 0; i < statTypes.length; i++) {
      var statType = statTypes[i];
      var statIds = this.getStatIds(statType);
      for (var j = 0; j < statIds.length; j++) {
        var statId = statIds[j];
        entries.push({ statType: statType, statId: statId });
      }
    }
    return entries;
  };

  Window_StatCompare.prototype.getRowsPerPage = function () {
    var lineHeight = this.lineHeight();
    return Math.max(
      1,
      Math.floor(
        (this.contents.height - lineHeight - this.getSortHintOffset()) /
          lineHeight,
      ),
    );
  };

  Window_StatCompare.prototype.getRowY = function (index) {
    return this.getSortHintOffset() + this.lineHeight() * index;
  };

  Window_StatCompare.prototype.getOriginalPageRows = function (pageType) {
    var rows = [];
    var statEntries = this.getPageStatEntries(pageType);
    for (var i = 0; i < statEntries.length; i++) {
      var entry = statEntries[i];
      var changed = false;
      if (this._tempActor) {
        var oldValue = this.getFormattedStatValue(
          this._actor,
          entry.statType,
          entry.statId,
        );
        var newValue = this.getFormattedStatValue(
          this._tempActor,
          entry.statType,
          entry.statId,
        );
        changed = newValue !== oldValue;
      }
      rows.push({
        kind: "stat",
        statType: entry.statType,
        statId: entry.statId,
        changed: changed,
      });
    }

    if (pageType === _.PAGE_TYPE_BASIC) {
      var stateEntries = this.getInflictableNegativeStateEntries();
      if (
        stateEntries.length > 0 &&
        this.shouldDisplayInflictableNegativeStates(stateEntries)
      ) {
        var statusChanged = false;
        for (var j = 0; j < stateEntries.length; j++) {
          if (stateEntries[j].change !== "unchanged") {
            statusChanged = true;
            break;
          }
        }
        rows.unshift({
          kind: "status",
          stateEntries: stateEntries,
          changed: statusChanged,
        });
      }
    }
    return rows;
  };

  Window_StatCompare.prototype.getAllPageRows = function () {
    var rows = [];
    for (var p = 0; p < _.pageOrder.length; p++) {
      rows = rows.concat(this.getOriginalPageRows(_.pageOrder[p]));
    }
    return rows;
  };

  Window_StatCompare.prototype.getDisplayedPageRows = function (pageType) {
    var actualPageType =
      pageType === undefined || pageType === null ? this._pageType : pageType;
    if (!this._tempActor || !_.autoSortRows) {
      return this.getOriginalPageRows(actualPageType);
    }

    var rows = this.getAllPageRows();
    var statusRow = null;
    var otherRows = [];
    for (var s = 0; s < rows.length; s++) {
      if (rows[s].kind === "status") {
        statusRow = rows[s];
      } else {
        otherRows.push(rows[s]);
      }
    }

    var changedRows = [];
    var unchangedRows = [];
    for (var k = 0; k < otherRows.length; k++) {
      if (otherRows[k].changed) {
        changedRows.push(otherRows[k]);
      } else {
        unchangedRows.push(otherRows[k]);
      }
    }
    rows = changedRows.concat(unchangedRows);
    if (statusRow) rows.unshift(statusRow);

    var pageIndex = _.pageOrder.indexOf(actualPageType);
    if (pageIndex < 0) pageIndex = 0;
    var rowsPerPage = this.getRowsPerPage();
    var start = pageIndex * rowsPerPage;
    return rows.slice(start, start + rowsPerPage);
  };

  Window_StatCompare.prototype.getDisplayedStatEntries = function (pageType) {
    var rows = this.getDisplayedPageRows(pageType);
    var entries = [];
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      if (row.kind === "stat") {
        entries.push({ statType: row.statType, statId: row.statId });
      }
    }
    return entries;
  };

  Window_StatCompare.prototype.getEquipmentDisplayContext = function () {
    var scene = SceneManager._scene;
    if (!scene) return null;

    var itemWindow;
    var slotWindow;
    if (scene instanceof Scene_Equip) {
      itemWindow = scene._itemWindow;
      slotWindow = scene._slotWindow;
    } else if (scene instanceof Scene_Battle) {
      itemWindow = scene._equipItemWindow;
      slotWindow = scene._slotWindow;
    } else {
      return null;
    }

    if (this._tempActor && itemWindow && itemWindow.active && slotWindow) {
      var previewSlotId = itemWindow._slotId;
      if (
        previewSlotId === undefined ||
        previewSlotId === null ||
        previewSlotId < 0
      ) {
        previewSlotId = slotWindow.index();
      }
      return {
        slotId: previewSlotId,
        item: itemWindow.item(),
        preview: true,
      };
    }
    if (slotWindow && slotWindow.active) {
      return {
        slotId: slotWindow.index(),
        item: null,
        preview: false,
      };
    }
    return null;
  };

  Window_StatCompare.prototype.getEquippedItemAtSlot = function (slotId) {
    var actor = this._actor;
    if (!actor || slotId === undefined || slotId === null || slotId < 0) {
      return null;
    }
    var equips = actor.equips();
    if (!equips) return null;
    return equips[slotId] || null;
  };

  Window_StatCompare.prototype.isWeaponEquipmentContext = function (
    actor,
    slotId,
    currentItem,
    item,
  ) {
    var equipSlots = actor && actor.equipSlots ? actor.equipSlots() : null;
    if (equipSlots && slotId >= 0 && equipSlots[slotId] === 1) return true;
    return !!(DataManager.isWeapon(currentItem) || DataManager.isWeapon(item));
  };

  Window_StatCompare.prototype.getItemAttackStateIds = function (item) {
    var stateIds = [];
    if (!item || !item.traits) return stateIds;
    for (var i = 0; i < item.traits.length; i++) {
      var trait = item.traits[i];
      if (
        trait.code !== Game_BattlerBase.TRAIT_ATTACK_STATE ||
        trait.value <= 0
      ) {
        continue;
      }
      if (stateIds.indexOf(trait.dataId) < 0) {
        stateIds.push(trait.dataId);
      }
    }
    return stateIds;
  };

  Window_StatCompare.prototype.itemContributesToNegativeStates = function (
    item,
    stateEntries,
  ) {
    var stateIds = this.getItemAttackStateIds(item);
    for (var i = 0; i < stateEntries.length; i++) {
      var entry = stateEntries[i];
      if (entry.change !== "removed" && stateIds.indexOf(entry.stateId) >= 0) {
        return true;
      }
    }
    return false;
  };

  Window_StatCompare.prototype.shouldDisplayInflictableNegativeStates = function (
    stateEntries,
  ) {
    var context = this.getEquipmentDisplayContext();
    if (!context) return true;

    var actor = this._actor;
    var currentItem = this.getEquippedItemAtSlot(context.slotId);
    var item = context.preview ? context.item : currentItem;
    if (
      this.isWeaponEquipmentContext(
        actor,
        context.slotId,
        currentItem,
        item,
      )
    ) {
      return true;
    }

    for (var i = 0; i < stateEntries.length; i++) {
      if (stateEntries[i].change !== "unchanged") return true;
    }
    return this.itemContributesToNegativeStates(item, stateEntries);
  };

  Window_StatCompare.prototype.getInflictableNegativeStates = function (actor) {
    if (!actor || typeof actor.attackStates !== "function") return [];

    var entries = [];
    var stateIds = actor.attackStates();
    for (var i = 0; i < stateIds.length; i++) {
      var stateId = stateIds[i];
      if (actor.attackStatesRate(stateId) <= 0) continue;

      var state = $dataStates[stateId];
      if (!state || state.iconIndex <= 0) continue;
      entries.push({ stateId: stateId, iconIndex: state.iconIndex });
    }
    return entries;
  };

  Window_StatCompare.prototype.getInflictableNegativeStateEntries =
    function () {
      var oldStates = this.getInflictableNegativeStates(this._actor);
      var entries = [];
      var i;
      if (!this._tempActor) {
        for (i = 0; i < oldStates.length; i++) {
          entries.push({
            stateId: oldStates[i].stateId,
            iconIndex: oldStates[i].iconIndex,
            change: "unchanged",
          });
        }
        return entries;
      }

      var newStates = this.getInflictableNegativeStates(this._tempActor);
      var added = [];
      var removed = [];
      var unchanged = [];
      var oldStateIds = [];
      var newStateIds = [];

      for (i = 0; i < oldStates.length; i++) {
        oldStateIds.push(oldStates[i].stateId);
      }
      for (i = 0; i < newStates.length; i++) {
        newStateIds.push(newStates[i].stateId);
      }

      for (i = 0; i < newStates.length; i++) {
        var newEntry = newStates[i];
        if (oldStateIds.indexOf(newEntry.stateId) < 0) {
          added.push({
            stateId: newEntry.stateId,
            iconIndex: newEntry.iconIndex,
            change: "added",
          });
        } else {
          unchanged.push({
            stateId: newEntry.stateId,
            iconIndex: newEntry.iconIndex,
            change: "unchanged",
          });
        }
      }
      for (i = 0; i < oldStates.length; i++) {
        var oldEntry = oldStates[i];
        if (newStateIds.indexOf(oldEntry.stateId) < 0) {
          removed.push({
            stateId: oldEntry.stateId,
            iconIndex: oldEntry.iconIndex,
            change: "removed",
          });
        }
      }

      return added.concat(removed, unchanged);
    };

  Window_StatCompare.prototype.getInflictableNegativeStateIcons = function () {
    var icons = [];
    var entries = this.getInflictableNegativeStateEntries();
    for (var i = 0; i < entries.length; i++) {
      var entry = entries[i];
      if (icons.indexOf(entry.iconIndex) < 0) icons.push(entry.iconIndex);
    }

    return icons;
  };

  Window_StatCompare.prototype.getInflictableStateLayout = function (
    entries,
    availableWidth,
  ) {
    var maxSize = Math.min(Window_Base._iconWidth, Window_Base._iconHeight);
    var minSize = Math.min(_.minStatusIconSize, maxSize);
    var count = entries.length;
    if (count === 0) {
      return { entries: [], size: maxSize, gap: 1, width: 0 };
    }

    for (var size = maxSize; size >= minSize; size -= 2) {
      var gap = Math.max(1, Math.floor(size / 10));
      var width = count * size + (count - 1) * gap;
      if (width <= availableWidth) {
        return { entries: entries, size: size, gap: gap, width: width };
      }
    }

    var fallbackSize = minSize;
    var fallbackGap = 1;
    var maxCount = Math.max(
      0,
      Math.floor((availableWidth + fallbackGap) / (fallbackSize + fallbackGap)),
    );
    var visibleEntries = entries.slice(0, maxCount);
    var visibleWidth =
      visibleEntries.length > 0
        ? visibleEntries.length * fallbackSize +
          (visibleEntries.length - 1) * fallbackGap
        : 0;
    return {
      entries: visibleEntries,
      size: fallbackSize,
      gap: fallbackGap,
      width: visibleWidth,
    };
  };

  Window_StatCompare.prototype.drawInflictableStateIcon = function (
    iconIndex,
    x,
    y,
    size,
  ) {
    if (size === Window_Base._iconWidth) {
      this.drawIcon(iconIndex, x, y);
      return;
    }

    var bitmap = ImageManager.loadSystem("IconSet");
    var pw = Window_Base._iconWidth;
    var ph = Window_Base._iconHeight;
    var sx = (iconIndex % 16) * pw;
    var sy = Math.floor(iconIndex / 16) * ph;
    this.contents.blt(bitmap, sx, sy, pw, ph, x, y, size, size);
  };

  Window_StatCompare.prototype.drawInflictableNegativeStates = function () {
    var oldStates = this.getInflictableNegativeStates(this._actor);
    var newStates = this._tempActor
      ? this.getInflictableNegativeStates(this._tempActor)
      : [];
    if (oldStates.length === 0 && newStates.length === 0) return;

    var lineHeight = this.lineHeight();
    var y = this.getRowY(this._lineIndex);
    this.drawDarkRect(0, y, this.contents.width, lineHeight);

    var label = _.negativeStatesText;
    var textX = this.textPadding();
    var labelWidth = this.textWidth(label);
    var arrowX = this.getRightArrowX();
    var oldAreaLeft = Math.ceil(textX + labelWidth + _.statusLabelGap);
    var oldValueRight = Math.floor(arrowX);
    var newAreaLeft = Math.ceil(arrowX + this._arrowWidth + _.statusArrowGap);
    var newValueRight = Math.floor(
      this.contents.width + textX - this._paramValueWidth,
    );
    var newOuterRight = Math.floor(this.contents.width - textX);
    var oldLayout = this.getInflictableStateLayout(
      oldStates,
      oldValueRight - oldAreaLeft,
    );
    var newLayout = this.getInflictableStateLayout(
      newStates,
      newOuterRight - newAreaLeft,
    );

    this.changeTextColor(this.systemColor());
    this.drawText(label, textX, y, labelWidth);
    this.resetTextColor();

    var oldX = oldValueRight - oldLayout.width;
    var oldY = y + Math.floor((lineHeight - oldLayout.size) / 2);
    var oldEntries = oldLayout.entries;
    for (var i = 0; i < oldEntries.length; i++) {
      var oldEntry = oldEntries[i];
      this.drawInflictableStateIcon(
        oldEntry.iconIndex,
        Math.round(oldX),
        oldY,
        oldLayout.size,
      );
      oldX += oldLayout.size + oldLayout.gap;
    }

    this.drawRightArrow(y);

    var newAnchorX = newValueRight - newLayout.size;
    var newFitX = newOuterRight - newLayout.width;
    var newX = Math.min(newAnchorX, newFitX);
    var newY = y + Math.floor((lineHeight - newLayout.size) / 2);
    var newEntries = newLayout.entries;
    for (var j = 0; j < newEntries.length; j++) {
      var newEntry = newEntries[j];
      this.drawInflictableStateIcon(
        newEntry.iconIndex,
        Math.round(newX),
        newY,
        newLayout.size,
      );
      newX += newLayout.size + newLayout.gap;
    }

    this._lineIndex++;
  };

  Window_StatCompare.prototype.drawAllStats = function (statType) {
    const statIds = this.getStatIds(statType);

    for (const statId of statIds) {
      const y = this.lineHeight() * this._lineIndex;
      this.drawStat(0, y, statType, statId);
      this._lineIndex++;
    }
  };

  // Replaces "drawItem"
  Window_StatCompare.prototype.drawStat = function (x, y, statType, statId) {
    this.drawDarkRect(x, y, this.contents.width, this.lineHeight());
    this.drawStatName(y, statType, statId);
    this.drawOldStatValue(y, statType, statId);
    this.drawRightArrow(y);
    if (!this._tempActor) return;
    this.drawNewStatValue(y, statType, statId);
    this.drawStatDifference(y, statType, statId);
  };

  Window_StatCompare.prototype.drawStatName = function (y, statType, statId) {
    const statName = this.getStatName(statType, statId);
    const x = this.textPadding();

    this.changeTextColor(this.systemColor());
    this.drawText(statName, x, y, this._paramNameWidth);
  };

  // Replaces "drawCurrentParam"
  Window_StatCompare.prototype.drawOldStatValue = function (
    y,
    statType,
    statId,
  ) {
    let x = this.contents.width - this.textPadding();
    x -= this._paramValueWidth * 3 + this._arrowWidth - this.textPadding() * 2;

    const value = this.getOldStatValue(statType, statId);
    const symbol = this.getValueSymbol(statType);

    this.resetTextColor();
    this.drawText(value + symbol, x, y, this._paramValueWidth, "right");
  };

  // Overwrites "drawRightArrow"
  Window_StatCompare.prototype.getRightArrowX = function () {
    var x = this.contents.width - this.textPadding();
    x -= this._paramValueWidth * 2 + this._arrowWidth - this.textPadding() * 2;
    return x;
  };

  Window_StatCompare.prototype.drawRightArrow = function (y) {
    this.changeTextColor(this.systemColor());
    this.drawText(
      _.rightArrowSymbol,
      this.getRightArrowX(),
      y,
      this._arrowWidth,
      "center",
    );
  };

  // Replaces "drawNewParam"
  Window_StatCompare.prototype.drawNewStatValue = function (
    y,
    statType,
    statId,
  ) {
    let x = this.contents.width - this.textPadding();
    x -= this._paramValueWidth * 2 - this.textPadding() * 2;

    const newValue = this.getNewStatValue(statType, statId);
    const diffValue = newValue - this.getOldStatValue(statType, statId);
    const symbol = this.getValueSymbol(statType);

    this.changeTextColor(this.paramchangeTextColor(diffValue));
    this.drawText(newValue + symbol, x, y, this._paramValueWidth, "right");
  };

  Window_StatCompare.prototype.formatValueDifference = function (value) {
    if (value > 0) {
      return " (+" + value + ")";
    } else {
      return " (" + value + ")";
    }
  };

  // Replaces "drawParamDifference"
  Window_StatCompare.prototype.drawStatDifference = function (
    y,
    statType,
    statId,
  ) {
    let x = this.contents.width - this.textPadding();
    x -= this._paramValueWidth - this.textPadding();

    const newValue = this.getNewStatValue(statType, statId);
    let diffValue = newValue - this.getOldStatValue(statType, statId);

    if (diffValue === 0) return;
    this.changeTextColor(this.paramchangeTextColor(diffValue));

    diffValue = this.formatValueDifference(diffValue);
    this.drawText(diffValue, x, y, this._paramValueWidth, "left");
  };

  Window_StatCompare.prototype.drawPageIndicators = function () {
    this.resetTextColor();

    const rect = {
      y: this.contents.height - this.lineHeight(),
      width: this.contents.width / 2,
      height: this.lineHeight(),
    };

    this.drawIndicator(Window_StatCompare.PAGE_DIRECTION_LEFT, rect);
    this.drawIndicator(Window_StatCompare.PAGE_DIRECTION_RIGHT, rect);
  };

  Window_StatCompare.prototype.getPageIndicatorText = function (direction) {
    if (Window_StatCompare.PAGE_DIRECTION_LEFT === direction) {
      return _.leftArrowSymbol + " " + _.prevPageText;
    } else {
      return _.nextPageText + " " + _.rightArrowSymbol;
    }
  };

  Window_StatCompare.prototype.drawIndicator = function (direction, rect) {
    const leftDirection = Window_StatCompare.PAGE_DIRECTION_LEFT;
    const isLeft = leftDirection === direction;
    const padding = 32;

    const rectX = isLeft ? 0 : rect.width;
    const textX = isLeft ? padding / 2 : rect.width;
    const text = this.getPageIndicatorText(direction);
    const maxWidth = isLeft ? this.textWidth(text) : rect.width - padding / 2;

    this.drawDarkRect(rectX, rect.y, rect.width, rect.height);
    this.drawText(text, textX, rect.y, maxWidth, isLeft ? "center" : "right");
  };

  // Deprecated

  Window_StatCompare.prototype.drawItem = function () {};
  Window_StatCompare.prototype.drawParamName = function () {};
  Window_StatCompare.prototype.drawCurrentParam = function () {};
  Window_StatCompare.prototype.drawNewParam = function () {};
  Window_StatCompare.prototype.drawParamDifference = function () {};

  //==========================================================
  // Scene_Equip
  //==========================================================

  var TY_Scene_Equip_onItemOk = Scene_Equip.prototype.onItemOk;
  Scene_Equip.prototype.onItemOk = function () {
    TY_Scene_Equip_onItemOk.call(this);
    if (this._compareWindow) {
      this._compareWindow.endPreviewSession(false);
      this._compareWindow.setTempActor(null);
    }
  };

  var TY_Scene_Equip_onItemCancel = Scene_Equip.prototype.onItemCancel;
  Scene_Equip.prototype.onItemCancel = function () {
    TY_Scene_Equip_onItemCancel.call(this);
    if (this._compareWindow) {
      this._compareWindow.endPreviewSession(true);
      this._compareWindow.setTempActor(null);
    }
  };

  var TY_Scene_Equip_onSlotCancel = Scene_Equip.prototype.onSlotCancel;
  Scene_Equip.prototype.onSlotCancel = function () {
    TY_Scene_Equip_onSlotCancel.call(this);
    if (this._compareWindow) {
      this._compareWindow.endPreviewSession(true);
      this._compareWindow.setTempActor(null);
    }
  };

  var TY_Window_EquipSlot_updateHelp = Window_EquipSlot.prototype.updateHelp;
  Window_EquipSlot.prototype.updateHelp = function () {
    TY_Window_EquipSlot_updateHelp.call(this);
    if (
      this._statusWindow &&
      typeof this._statusWindow.isSelectionActive === "function" &&
      !this._statusWindow.isSelectionActive()
    ) {
      this._statusWindow.endPreviewSession(true);
      this._statusWindow.setTempActor(null);
      this._statusWindow.refresh();
    }
  };

  Scene_Equip.prototype.canChangeComparePage = function () {
    return this._lowerRightVisibility && this._compareWindow;
  };

  Scene_Equip.prototype.updateLowerRightWindowTriggers = function () {
    if (!this.canChangeComparePage()) return;
    if (Input.isRepeated(Window_StatCompare.PAGE_DIRECTION_LEFT)) {
      this._compareWindow.changePage(Window_StatCompare.PAGE_DIRECTION_LEFT);
    } else if (Input.isRepeated(Window_StatCompare.PAGE_DIRECTION_RIGHT)) {
      this._compareWindow.changePage(Window_StatCompare.PAGE_DIRECTION_RIGHT);
    }
  };

  //==========================================================
  // Scene_Battle
  //==========================================================

  var TY_Scene_Battle_onEquipItemOk = Scene_Battle.prototype.onEquipItemOk;
  if (TY_Scene_Battle_onEquipItemOk) {
    Scene_Battle.prototype.onEquipItemOk = function () {
      TY_Scene_Battle_onEquipItemOk.call(this);
      if (this._compareWindow) {
        this._compareWindow.endPreviewSession(false);
        this._compareWindow.setTempActor(null);
      }
    };
  }

  var TY_Scene_Battle_onEquipItemCancel =
    Scene_Battle.prototype.onEquipItemCancel;
  if (TY_Scene_Battle_onEquipItemCancel) {
    Scene_Battle.prototype.onEquipItemCancel = function () {
      TY_Scene_Battle_onEquipItemCancel.call(this);
      if (this._compareWindow) {
        this._compareWindow.setTempActor(null);
      }
    };
  }

  // Adds compatibility with commandequip.js by Jeneeus Guruman
  const TY_Scene_Battle_update = Scene_Battle.prototype.update;
  Scene_Battle.prototype.update = function () {
    TY_Scene_Battle_update.call(this);
    this.updateLowerRightWindowTriggers();
  };

  Scene_Battle.prototype.canChangeComparePage = function () {
    return this._compareWindow && this._compareWindow.visible;
  };

  Scene_Battle.prototype.updateLowerRightWindowTriggers = function () {
    if (!this.canChangeComparePage()) return;
    if (Input.isRepeated(Window_StatCompare.PAGE_DIRECTION_LEFT)) {
      this._compareWindow.changePage(Window_StatCompare.PAGE_DIRECTION_LEFT);
    } else if (Input.isRepeated(Window_StatCompare.PAGE_DIRECTION_RIGHT)) {
      this._compareWindow.changePage(Window_StatCompare.PAGE_DIRECTION_RIGHT);
    }
  };

  var toggleAutoSortByKey = function (event) {
    if (event.repeat || event.ctrlKey || event.altKey || event.metaKey) return;
    if (event.keyCode !== _.sortToggleKeyCode) return;
    var scene = SceneManager._scene;
    var compareWindow = scene && scene._compareWindow;
    if (!compareWindow || !compareWindow.visible) return;
    if (!compareWindow.isSelectionActive()) return;
    event.preventDefault();
    event.stopPropagation();
    compareWindow.toggleAutoSort();
  };
  window.addEventListener("keydown", toggleAutoSortByKey, true);

  //==========================================================
  // End of File
  //==========================================================
})(TY.detailedEquip);
