/*:
 * @plugindesc v2.5 - Includes a list of QoL and General changes to the game.
 * @author Toby Yasha, Fokuto, Nemesis, Atlasle, 咸鱼鱼糕
 *
 * @help
 *
 * ------------------------ CHANGES ------------------------------
 *
 * [!] General Changes:
 * - Fixed battle status window showing status effect icons.
 *
 * - Added option for enabling/disabling waiting for 
 *   animations to complete before applying damage/healing.
 *
 * - Fixed 'scope' of null and hopefully 'action' of null crashes
 *   by porting changes from the RPG Maker MZ 1.7.0 update.
 *
 * - Fixed various action methods that would having undefined:
 *   - Subject
 *   - Target
 *   - Action Item(aka skill or item data)
 *
 * - Fixed Hardened heart and Last Defense reducing damage
 *   by too much.
 *
 * - Fixed select highlight not playing correctly on
 *   enemies when they have a state animation.
 *
 * - Fixed the NW.js process not properly closing due to NW.js
 *   update to v78.
 *   - This basically means the game would still be open in the 
 *     Task Manager.
 *
 * - Fixed flickering of event sprites using character images.
 * 
 * - Fixed pixel gaps between event sprites and map tiles during fast scrolling.
 *
 * - Added input buffering and fixed bug where quick diagonal taps could sometimes get dropped
 *
 * [!] PrettySleekGauges Changes:
 * - Fixed gauges not clearing number values when updating.
 *
 * [!] YEP_BattleEngineCore Changes:
 * - Added option for enabling/disabling waiting
 *   for reflect animation before applying effect.
 * - Fixed dead battlers with queued actions blocking the turn queue.
 *
 * - Prevents access to the party window(Fight, Run) by any means.
 *
 * - Prevents actor window from changing selected command when pressing cancel.
 *
 * - Fixed crash when unable to retrieve action speed.
 *
 * [!] YEP_X_AnimatedSVEnemies Changes:
 * - Fixed crash when trying to update enemy position.
 *
 * [!] GALV_LayerGraphics Changes:
 * - Fixed crash on hexen scene by preventing the plugin from 
 *   removing non-existing layers.
 *
 * [!] Galv_ExAgiTurn Changes:
 * - Extra turn label will now be hidden when in the equipment menu.
 * - Equipment changes made during an extra turn now consume that extra
 *   turn instead of the actor's next normal turn.
 *
 * [!] malcommandequip_edits Changes:
 * - Extra turn label will now be hidden when in the equipment menu.
 * - Battle equipment changes now refresh equipment-dependent skills and
 *   actor battle images immediately.
 *
 * [!] Olivia_OctoBattle Changes:
 * - Opening actions such as FIRST_ATTACKS and En Garde no longer regenerate
 *   Boost Points before the first normal turn.
 * - Allows Rev Points to be adjusted with Page Up and Page Down while
 *   selecting an enemy body part. If a selected action with a Rev Point requirement
 *   cannot have its Rev Points removed during target selection, increasing Rev Points is only
 *   allowed if the action's requirement is still met.
 * - Enemies no longer take voluntary or forced actions or resolve turn-end
 *   effects during the opening pre-battle turn, Counterattacks and magic
 *   reflection still work normally.
 *
 * [!] HIME_EnemyReinforcements Changes:
 * - Fixed enemy sprites being on top of actor sprites in battle
 *   when adding reinforcements.
 *
 * [!] VE_BasicModule/VE_FogAndOverlay Changes:
 * - Fixed sprite order in battle being messed up because it was
 *   updated every frame.
 * 
 * [!] GALV_BustMenu Changes:
 * - Fixed bust pictures not appearing when opening the menu.
 *
 * [!] Place below these plugins or as low as possible:
 * - PrettySleekGauges
 * - YEP_BattleEngineCore
 * - YEP_BuffsStatesCore
 * - YEP_X_AnimatedSVEnemies
 * - HIME_EnemyReinforcements
 * - VE_BasicModule
 * - VE_FogAndOverlay
 * - GALV_BustMenu
 *
 * ------------------------ UPDATES ------------------------------
 *
 * Version 1.1 - 10/1/2024
 * - Added plugin parameters for animation waiting.
 * - Improved code to prevent potential errors if 
 * certain plugins are not present.
 * - Fixed a bug with the party window code that prevented
 *   actors from cancelling their actions.
 * - Added fix for a crash with YEP_X_AnimatedSVEnemies.
 * 
 * Version 1.2 - 10/2/2024
 * - Added fix for crashes related to forced actions in battle:
 *   'scope' of null and hopefully 'action' of null.
 *
 * Version 1.3 - 10/4/2024
 * - Added fix for crashing on hexen due to GALV_LayerGraphics
 *   trying to remove invalid layer.
 *
 * Version 1.3.1 - 10/5/2024
 * - Removed GALV_LayerGraphics fix from this plugin, instead
 *   fix is applied directly on the GALV_LayerGraphics.js plugin.
 *   NOTE: This is done in order to prevent "Sprite_LayerGraphicS
 *   is not defined" from happening.
 *
 * Version 1.4 - 10/6/2024
 * - Added a fix for wrong sprite layering caused by 
 *   HIME_EnemyReinforcements in battle.
 *  
 * Version 1.5 - 10/8/2024
 * - Added a fix to a method from VE_BasicModule/VE_FogAndOverlay
 *   which was messing with the order of battle sprites.
 *
 * Version 1.6 - 10/9/2024
 * - Added a fix for crashing due to not being able to retrieve 
 *   action speed from YEP_BattleEngineCore's Game_Action method.
 *
 * Version 1.7 - 10/11/2024
 * - Added a fix for select highlight not playing correctly on
 *   enemies when they have a state animation.
 * - Added a fix Hardened heart and Last Defense reducing damage
 *   by too much.
 * - Added a fix for 0% state rate to not prevent statuses when
 *   inflicted with certain hits/add state.
 *
 * Version 1.8 - 10/12/2024
 * - Added failsafe measurements to actions if subject doesn't exist
 *   anymore.
 *
 * Version 1.8.1 - 10/15/2024
 * - Removed the fix for jittering in the overworld.
 * - Added checks for the extra turn label so that it gets hidden
 *   when in the Equip menu.
 *
 * Version 1.8.2 - 10/16/2024
 * - Moved the check for the action's item to be before we decide
 *   on a target for a forced action.
 *   - Game_Battler.prototype.forceAction (Affected method)
 *   - This change is done in order to prevent crashing when the
 *     action's item is undefined/null.
 *
 * Version 1.8.3 - 10/17/2024
 * - Fixed command remember option not mattering.
 *   - Window_ActorCommand.prototype.selectLast (Affected method)
 *
 * Version 1.9 - 7/7/2025
 * - Removed "Wait for Animation" parameter (temporarily(?)).
 * - Removed "Wait for Reflect" parameter (temporarily(?)).
 * Dev Comment: These two were basically not even used.
 * Might return them in the future if used or in another form.
 * 
 * - Removed "0% state rate" fix since it would crash the game.
 * 
 * - Slightly refactored code.
 * - Added JSDoc style comments for members and methods.
 * - Added compatibility patches for "TY_QuickSave":
 *   - Added a patch to ensure game window can be properly closed.
 *     - SceneManager.terminate (Affected method)
 *   - Fixed "SceneManager.onKeyDown" overwriting changes made by 
 *     "TY_QuickSave".
 * - Added a fix to ensure NW.js process is properly ended when
 *   the game window is closed.
 *   - NOTE: This happened because of the update to v78 of NW.js.
 * - DevTools now can be called even during the deployed version
 *   of the game.
 *
 * Version 2.0 - 8/30/2026
 * - Fixed flickering of event sprites using character images
 *   when executing the "Change Tileset" map command.
 *   - Fixed bug where event image persists when switching to 
 *     a blank image event page from previous fix
 *
 * Version 2.1 - 9/02/2026
 * - Fixed pixel gaps during fast map scrolling by rounding sprite/tilemap positions.
 * 
 * Version 2.2 - 10/1/2026
 * - Fixed bust pictures not appearing when opening the menu.
 *
 * Version 2.3 - 12/4/2026
 * - Bust picture fix now only applies when GALV_BustMenu is loaded.
 * - Added input buffering and fixed bug where quick diagonal taps could sometimes get dropped

 * Version 2.4 - 12/25/2026
 * - Allowed Olivia_OctoBattle's Boost Point controls to be used while selecting
 *   enemy body parts.
 *
 * Version 2.5 - 12/26/2026
 * - Extra-turn equipment changes now consume the extra turn and immediately
 *   refresh equipment-dependent skills and actor battle images.
 * - Opening actions such as FIRST_ATTACKS and En Garde no longer regenerate
 *   free Boost Points or let enemies take voluntary/forced actions or resolve
 *   turn-end effects before the first normal turn, Counterattacks and magic
 *   reflection remain unchanged.
 * - Fixed group kills leaving a dead battler's unremovable action as the
 *   current subject and stalling the battle turn queue.
 * - Fixed HIME reinforcement removals cutting off enemy collapse animations;
 *   removed sprites now fade out without delaying battle logic.
 */

var TY = TY || {};
TY.terminaTweaks = TY.terminaTweaks || {};

(function (_) {
  let fEXTURNvisible = true;

  //===============================================================
  // Public Methods
  //===============================================================

  /**
   * NOTE: This has been taken from the RPG Maker MZ "main.js" file
   * in order to fix issues brought with updating the NW.js version to v78.
   */
  _.hookNwjsClose = function () {
    // [Note] When closing the window, the NW.js process sometimes does
    //   not terminate properly. This code is a workaround for that.
    if (typeof nw === "object") {
      nw.Window.get().on("close", () => nw.App.quit());
    }
  };

  _.hookNwjsClose();

  //===============================================================
  // Game_Battler
  //===============================================================

  /**
   * BUGFIX: Adds a new action only if the action's item/skill data is valid.
   * NOTE: This bug fix is important in combating the "removeCurrentAction" of null.
   * NOTE: This is bug fix is ported from the RPG Maker MZ 1.7.0 update.
   * NOTE: Enemy forced actions are also skipped during the opening turn.
   */
  Game_Battler.prototype.forceAction = function (skillId, targetIndex) {
    if (this.isEnemy() && TY_PreBattleTurn_isOpening()) return;
    this.clearActions();

    const action = new Game_Action(this, true);
    action.setSkill(skillId);

    if (action.item()) {
      if (targetIndex === -2) {
        action.setTarget(this._lastTargetIndex);
      } else if (targetIndex === -1) {
        action.decideRandomTarget();
      } else {
        action.setTarget(targetIndex);
      }

      this._actions.push(action);
    }
  };

  /**
   * BUGFIX: Always removes the current action, even if its owner died while
   * the action was still queued.
   * NOTE: YEP_BattleEngineCore's replacement only shifts the action while
   *       _hp > 0. During group kills a current subject can drop to 0 HP with
   *       its action still at _actions[0]. The invalid action is then retried
   *       forever, leaving BattleManager stuck in the 'turn' phase with no
   *       command window for the player. The original engine unconditionally
   *       removes the action whenever one exists.
   */
  Game_Battler.prototype.removeCurrentAction = function () {
    if (this._actions.length > 0) {
      this._actions.shift();
    }
  };

  //===============================================================
  // Game_Action
  //===============================================================

  /**
   * BUGFIX: Ensures the subject is defined when trying to
   * obtain the action's speed.
   *
   * @alias Game_Action.prototype.speed
   *
   * @returns {number} The action speed used for the turn
   * order in battle.
   */
  const TY_Game_Action_speed = Game_Action.prototype.speed;
  Game_Action.prototype.speed = function () {
    if (this.subject()) {
      return TY_Game_Action_speed.call(this);
    } else {
      let speed = 0;
      if (this.item()) {
        speed += this.item().speed;
      }
      if (this.subject() && this.isAttack()) {
        speed += this.subject().attackSpeed();
      }
      return speed;
    }
  };

  /**
   * BUGFIX: Ensure subject exists before checking for confusion.
   */
  Game_Action.prototype.prepare = function () {
    if (this.subject() && this.subject().isConfused() && !this._forcing) {
      this.setConfusion();
    }
  };

  /**
   * BUGFIX: Ensure subject exists before checking if action can be used.
   *
   * @returns {boolean} True is action is valid and can be used.
   */
  Game_Action.prototype.isValid = function () {
    return (
      (this._forcing && this.item()) ||
      (this.subject() && this.subject().canUse(this.item()))
    );
  };

  /**
   * BUGFIX: Hardened heart and last defense fix(by Fokuto).
   */
  Game_Action.prototype.onReactStateEffects = function (target, value) {
    let states = target.states();
    states = states.reverse();

    let originalValue = value;

    for (let i = 0; i < states.length; ++i) {
      let state = states[i];
      if (!state) continue;
      value = this.processStProtectEffects(target, state, value, originalValue);
    }

    return Yanfly.LunStPro.Game_Action_onReact.call(this, target, value);
  };

  //===============================================================
  // Window_Base
  //===============================================================

  /**
   * Replace level with status effects (5x3).
   */
  Window_Base.prototype.drawActorLevel = function (actor, x, y) {
    let icons = actor.allIcons();

    for (let j = 0; j < 3; j++) {
      for (let i = 0; i < 5; i++) {
        this.drawIcon(
          icons[i + 5 * j],
          x + Window_Base._iconWidth * i,
          y + Window_Base._iconHeight * j,
        );
      }
    }
  };

  /**
   * Replace status effects in equip and skill menu with nothing.
   */
  Window_Base.prototype.drawActorIcons = function (actor, x, y) {
    wzSOffset = false;

    let z = SceneManager._scene;
    let n = 22;

    // check if on pause menu and reduce visible states to 5
    if (
      SceneManager._scene instanceof Scene_Menu ||
      SceneManager._scene instanceof Scene_Item
    ) {
      n = 5;
    }

    // im going to hell for this
    if (
      (z._actorCommandWindow &&
        !z._actorCommandWindow.active &&
        z._actorWindow &&
        !z._actorWindow.active &&
        z._equipStatusWindow &&
        z._equipStatusWindow.active &&
        z._enemyWindow &&
        !z._enemyWindow.active) ||
      (z._statusWindow && z._statusWindow.active)
    ) {
      n = 5;
      this.resetTextColor();
      wzSOffset = true;
    } else {
      fEXTURNvisible = true;
      var icons = actor.allIcons();
      for (let i = 0; i < n; i++) {
        this.drawIcon(icons[i], x + Window_Base._iconWidth * i, y);
      }
    }

    if (
      z._actorCommandWindow &&
      !z._actorCommandWindow.active &&
      z._enemyWindow &&
      !z._enemyWindow.active &&
      z._actorWindow &&
      !z._actorWindow.active
    ) {
    } else if (wzSOffset) {
      this.drawActorIconsTurns(
        actor,
        x,
        y - (Window_Base._iconHeight + 6),
        n * Window_Base._iconWidth,
      );
    } else {
      this.drawActorIconsTurns(actor, x, y - 2, n * Window_Base._iconWidth);
    }
  };

  //===============================================================
  // Window_BattleStatus
  //===============================================================

  /**
   * BUGFIX: Changed battle status window to not draw status effect icons(by Toby Yasha).
   *
   * NOTE: Because they aren't draw properly due to limited space.
   */
  Window_BattleStatus.prototype.drawActorIcons = function () {};

  //===============================================================
  // Window_ActorCommand
  //===============================================================

  /**
   * Reset the cursor's position to index 0 only if "Command Remember"
   * isn't enabled.
   */
  Window_ActorCommand.prototype.selectLast = function () {
    if (this._actor && ConfigManager.commandRemember) {
      var symbol = this._actor.lastCommandSymbol();
      this.selectSymbol(symbol);
      if (symbol === "skill") {
        var skill = this._actor.lastBattleSkill();
        if (skill) {
          this.selectExt(skill.stypeId);
        }
      }
    } else {
      this.select(0);
    }
  };

  //===============================================================
  // Special_Gauge
  //===============================================================

  if (Imported.PrettySleekGauges) {
    /**
     * BUGFIX: Fixed gauges not clearing number values when updating(by Toby Yasha).
     */
    Special_Gauge.prototype.refresh = function () {
      var gy = this._y + this._window.lineHeight() - 2;
      if (this._vocab) {
        this._window.contents.clearRect(
          this._x - 1,
          this._y,
          this._width + 2,
          this._window.lineHeight(),
        ); // Fixed Here
      } else {
        gy -= this._height;
        this._window.contents.clearRect(
          this._x,
          gy,
          this._width + 2,
          this._height,
        );
      }
      this.drawGauge();
      this.drawText();
    };
  }

  //===============================================================
  // Sprite_Battler
  //===============================================================

  /**
   * BUGFIX: Fix select highlight not playing if the enemy has a
   * state animation which makes their sprite flash(by Fokuto).
   */
  Sprite_Battler.prototype.updateSelectionEffect = function () {
    var target = this._effectTarget;
    if (this._battler.isSelected()) {
      this._selectionEffectCount++;
      if (this._selectionEffectCount % 30 < 15) {
        target._colorTone = [40, 40, 40, 40];
        target.setBlendColor([255, 255, 255, 1]);
      } else {
        target._colorTone = [0, 0, 0, 0];
        target.setBlendColor([0, 0, 0, 0]);
      }
    } else if (this._selectionEffectCount > 0) {
      this._selectionEffectCount = 0;
      target._colorTone = [0, 0, 0, 0];
      target.setBlendColor([0, 0, 0, 0]);
    }
  };

  //===============================================================
  // Sprite_Actor
  //===============================================================

  /**
   * Removes delay when being hit (only useful for damage DURING animations)
   */
  Sprite_Actor.prototype.startMotion = function (motionType) {
    const newMotion = Sprite_Actor.MOTIONS[motionType];

    if (this._motion !== newMotion) {
      this._motion = newMotion;
      this._motionCount = 0;
      this._pattern = 0;
    } else {
      this._actor.clearMotion();
      this._motion = newMotion;
      this._motionCount = 0;
      this._pattern = 0;
    }
  };

  //===============================================================
  // Sprite_ExTurn
  //===============================================================

  /**
   * Make the extra turn label not overlap on the larger skill and item windows(by Fokuto).
   */
  Sprite_ExTurn.prototype.update = function () {
    Sprite.prototype.update.call(this);
    z = SceneManager._scene;

    if (
      (z._skillWindow && z._skillWindow.active) ||
      (z._itemWindow && z._itemWindow.active)
    ) {
      fEXTURNvisible = false;
    } else if (z._actorCommandWindow && z._actorCommandWindow.active) {
      fEXTURNvisible = true;
    }

    this.opacity +=
      Galv.EXTURN.active && fEXTURNvisible
        ? Galv.EXTURN.fade
        : -Galv.EXTURN.fade;
  };

  //===============================================================
  // Sprite_Animation
  //===============================================================

  if (Imported.YEP_X_AnimatedSVEnemies) {
    /**
     * BUGFIX: Fixed crash caused by YEP_X_AnimatedSVEnemies.js at line 2773.
     * The problem is that "parent" can be null and if "parent._battler" is called
     * then that results in an error.
     *
     * @alias Sprite_Animation.prototype.updateSvePosition
     */
    const TY_Sprite_Animation_updateSvePosition =
      Sprite_Animation.prototype.updateSvePosition;
    Sprite_Animation.prototype.updateSvePosition = function () {
      if (this._target && this._target.parent) {
        TY_Sprite_Animation_updateSvePosition.call(this);
      }
    };
  }

  //===============================================================
  // Spriteset_Battle
  //===============================================================

  /**
   * Initializes member property that keeps track of sorted battler sprites
   *
   * @alias Spriteset_Battle.prototype.initialize
   */
  const TY_Spriteset_Battle_initialize = Spriteset_Battle.prototype.initialize;
  Spriteset_Battle.prototype.initialize = function () {
    TY_Spriteset_Battle_initialize.call(this);
    this._battleSpritesSorted = false;
    this._tyFadingEnemySprites = [];
  };

  if (Imported.EnemyReinforcements) {
    /** HIME_EnemyReinforcements */

    var TY_ENEMY_GHOST_FADE_FRAMES = 32;

    /**
     * BUGFIX: Fades an old enemy sprite instead of letting HIME's immediate
     * sprite rebuild make it disappear in a single frame.
     * NOTE: The sprite is detached from the live enemy list and only kept as
     *       a presentation ghost. Game_Troop members, battle actions and the
     *       turn queue are still updated immediately by HIME.
     */
    var TY_Sprite_Enemy_updateFadingGhost = function () {
      if (this._tyFadeFramesLeft <= 0) return;
      this._tyFadeFramesLeft--;
      if (this._tyFadeFramesLeft <= 0) {
        this.opacity = 0;
        this.visible = false;
        return;
      }
      this.opacity =
        this._tyFadeStartOpacity *
        (this._tyFadeFramesLeft / this._tyFadeDuration);
    };

    /**
     * BUGFIX: Keeps removed or already-dead enemy sprites visible as temporary
     * ghosts when HIME removes and rebuilds the entire enemy sprite set.
     * NOTE: HIME removes every old sprite from the battlefield even when only
     *       one reinforcement troop was removed. Recreated sprites for dead
     *       enemies start at opacity 0, so old sprites must be retained briefly
     *       to preserve the normal fade while the logical enemies are
     *       still removed immediately.
     */
    var TY_Spriteset_Battle_queueEnemyGhosts = function (oldSprites) {
      var members = $gameTroop.members();
      var fadingSprites = this._tyFadingEnemySprites;

      for (var i = 0; i < oldSprites.length; i++) {
        var sprite = oldSprites[i];
        var enemy = sprite && sprite._enemy;
        if (!enemy || !sprite.visible || sprite.opacity <= 0) continue;

        var wasRemoved = members.indexOf(enemy) < 0;
        var wasDead = !enemy.isAlive();
        if (!wasRemoved && !wasDead) continue;

        if (sprite.parent) sprite.parent.removeChild(sprite);

        if (sprite._svBattlerEnabled && sprite._mainSprite) {
          sprite._mainSprite.blendMode = Graphics.BLEND_ADD;
          sprite._mainSprite.setBlendColor([255, 128, 128, 128]);
        } else {
          sprite.blendMode = Graphics.BLEND_ADD;
          sprite.setBlendColor([255, 128, 128, 128]);
        }

        sprite._tyFadeDuration = TY_ENEMY_GHOST_FADE_FRAMES;
        sprite._tyFadeFramesLeft = TY_ENEMY_GHOST_FADE_FRAMES;
        sprite._tyFadeStartOpacity = sprite.opacity;
        sprite.update = TY_Sprite_Enemy_updateFadingGhost;
        fadingSprites.push(sprite);

        var insertIndex = this._battleField.children.length;
        for (var j = 0; j < this._actorSprites.length; j++) {
          var actorIndex = this._battleField.getChildIndex(
            this._actorSprites[j],
          );
          if (actorIndex >= 0 && actorIndex < insertIndex) {
            insertIndex = actorIndex;
          }
        }
        this._battleField.addChildAt(sprite, insertIndex);
      }
    };

    /**
     * BUGFIX: Removes finished presentation ghosts after the battlefield has
     * updated, so removing a sprite cannot skip the next sibling's update.
     *
     * @alias Spriteset_Battle.prototype.update
     */
    var TY_Spriteset_Battle_update = Spriteset_Battle.prototype.update;
    Spriteset_Battle.prototype.update = function () {
      TY_Spriteset_Battle_update.call(this);
      var fadingSprites = this._tyFadingEnemySprites;
      if (!fadingSprites) return;
      for (var i = fadingSprites.length - 1; i >= 0; i--) {
        var sprite = fadingSprites[i];
        if (sprite._tyFadeFramesLeft > 0) continue;
        if (sprite.parent) sprite.parent.removeChild(sprite);
        fadingSprites.splice(i, 1);
      }
    };

    /**
     * Calls the method for ordering the battler sprites(actors and enemies).
     *
     * @alias Spriteset_Battle.prototype.refreshEnemyReinforcements
     */
    const TY_Spriteset_Battle_refreshEnemyReinforcements =
      Spriteset_Battle.prototype.refreshEnemyReinforcements;
    Spriteset_Battle.prototype.refreshEnemyReinforcements = function () {
      var oldSprites = this._enemySprites ? this._enemySprites.slice() : [];
      TY_Spriteset_Battle_refreshEnemyReinforcements.call(this);
      this.reorderBattlerSprites();
      TY_Spriteset_Battle_queueEnemyGhosts.call(this, oldSprites);
    };

    /**
     * Get the index of the last enemy, then use it to move
     * the first actor above the enemies in the battlefield container.
     * Then move the rest of the actors based on the index of the previous actor.
     *
     * NOTE: This is done in order to prevent the "Gas Canister" enemy from rendering over actor sprites.
     */
    Spriteset_Battle.prototype.reorderBattlerSprites = function () {
      const lastEnemyIndex = this._enemySprites.length - 1;

      if (lastEnemyIndex >= 0) {
        const enemy = this._enemySprites[lastEnemyIndex];
        const enemyIndex = this._battleField.getChildIndex(enemy);

        for (let i = 0; i < this._actorSprites.length; i++) {
          const actor = this._actorSprites[i];

          if (i === 0) {
            this._battleField.setChildIndex(actor, enemyIndex);
          } else {
            const prevActor = this._actorSprites[i - 1];
            const prevIndex = this._battleField.getChildIndex(prevActor);
            this._battleField.setChildIndex(actor, prevIndex);
          }
        }
      }
    };
  } /** HIME_EnemyReinforcements */

  if (Imported["VE - Basic Module"]) {
    /** VE_BasicModule -- VE_FogAndOverlay */

    /**
     * BUGFIX: Sort battle sprites only once instead of every frame.
     *
     * NOTE: This is done in order to prevent the "Gas Canister" enemy from rendering over actor sprites.
     *
     * @alias Spriteset_Battle.prototype.sortBattleSprites
     */
    const TY_Spriteset_Battle_sortBattleSprites =
      Spriteset_Battle.prototype.sortBattleSprites;
    Spriteset_Battle.prototype.sortBattleSprites = function () {
      if (!this._battleSpritesSorted) {
        TY_Spriteset_Battle_sortBattleSprites.call(this);
        this._battleSpritesSorted = true;
      }
    };
  } /** VE_BasicModule -- VE_FogAndOverlay */

  //===============================================================
  // Scene_Battle
  //===============================================================

  /**
   * Reverts the method back to native RPG Maker MV.
   *
   * NOTE:This is because there was a conflict with YEP_BattleEngineCore.
   *
   * NOTE: I think the conflict was that the battle either froze when trying to
   * go previous command(ex: from actor command window to party command window)
   *
   * @alias Scene_Battle.prototype.createActorCommandWindow
   */
  const TY_Scene_Battle_createActorCommandWindow =
    Scene_Battle.prototype.createActorCommandWindow;
  Scene_Battle.prototype.createActorCommandWindow = function () {
    TY_Scene_Battle_createActorCommandWindow.call(this);
    this._actorCommandWindow.setHandler(
      "cancel",
      this.selectPreviousCommand.bind(this),
    );
  };

  /**
   * Reverts the method back to native RPG Maker MV.
   *
   * NOTE: This is because there was a conflict with YEP_BattleEngineCore.
   */
  Scene_Battle.prototype.selectPreviousCommand = function () {
    BattleManager.selectPreviousCommand();
    this.changeInputWindow();
  };

  /**
   * Prevents going to the the party command window when cancelling your current command.
   * Example: actor command window -> party command window
   *
   * @override
   */
  Scene_Battle.prototype.changeInputWindow = function () {
    if (BattleManager.isInputting()) {
      if (BattleManager.actor()) {
        this.startActorCommandSelection();
      } else {
        this.selectNextCommand();
      }
    } else {
      this.endCommandSelection();
    }
  };

  /**
   * Make the extra turn label hide itself in the equip menu(by Fokuto).
   */
  Scene_Battle.prototype.commandEquipment = function () {
    fEXTURNvisible = false;
    fWINDOWopen = true;

    MalcommandEquipment.call(this);
    BattleManager.actor()._origEquips = [];

    for (let i = 0; i < BattleManager.actor()._equips.length; i++) {
      if (BattleManager.actor()._equips[i]) {
        BattleManager.actor()._origEquips[i] =
          BattleManager.actor()._equips[i]._itemId;
      } else {
        BattleManager.actor()._origEquips[i] = 0;
      }
    }
  };

  //===============================================================
  // Window_BattleEnemy
  //===============================================================

  /**
   * Whether the Window_BattleEnemy Boost Point patch is installed.
   */
  var TY_Window_BattleEnemy_boostInstalled = false;

  /**
   * Gets an action's Boost Point requirement, if it has one.
   */
  var TY_Window_BattleEnemy_boostRequirement = function (item) {
    if (!item || !item.note) return null;
    return item.note.match(/<Require (?:(\d+)|(>=|>|=|<=|<) (\d+)) BP>/i);
  };

  /**
   * Checks whether a Boost Point value satisfies an action's requirement.
   */
  var TY_Window_BattleEnemy_meetsBoostRequirement = function (item, bp) {
    var match = TY_Window_BattleEnemy_boostRequirement(item);
    if (!match) return true;
    var operator = match[2] || ">=";
    var required = Number(match[1] || match[3]);
    switch (operator) {
      case ">=":
        return bp >= required;
      case ">":
        return bp > required;
      case "=":
        return bp === required;
      case "<=":
        return bp <= required;
      case "<":
        return bp < required;
      default:
        return false;
    }
  };

  /**
   * Checks if Boost Points can be changed during body-part selection.
   *
   * NOTE: Actions with a Boost Point requirement cannot be unboosted.
   *
   */
  var TY_Window_BattleEnemy_canAdjustBoost = function (window, delta) {
    var scene = SceneManager._scene;
    if (
      !(scene instanceof Scene_Battle) ||
      scene._enemyWindow !== window ||
      !window.isOpenAndActive() ||
      !BattleManager.isInputting()
    ) {
      return false;
    }

    var actor = BattleManager.actor();
    var action = BattleManager.inputtingAction();
    var item = action && action.item();
    if (!actor || !item) return false;

    if (delta > 0) {
      return (
        actor.canBoostBP() &&
        TY_Window_BattleEnemy_meetsBoostRequirement(item, actor.useBP() + 1)
      );
    }
    return (
      actor.canUnboostBP() && !TY_Window_BattleEnemy_boostRequirement(item)
    );
  };

  /**
   * Temporarily lets Olivia's Boost command run from the target window.
   *
   * NOTE: YEP draws the enemy name directly in the help window, so it needs to
   * be redrawn after Olivia's refresh.
   */
  var TY_Window_BattleEnemy_callCursor = function (
    window,
    cursorFunction,
    allowBoostControl,
  ) {
    if (!allowBoostControl) {
      cursorFunction.call(window);
      return;
    }

    var wasRestricted = window._isBoostRestricted;
    window._isBoostRestricted = false;
    try {
      cursorFunction.call(window);
      if (typeof window.updateHelp === "function") window.updateHelp();
    } finally {
      window._isBoostRestricted = wasRestricted;
    }
  };

  /**
   * NOTE: TY may be loaded before Olivia_OctoBattle, so this also runs from
   * Scene_Boot.start after all plugins have loaded.
   */
  var TY_Window_BattleEnemy_installBoostControl = function () {
    if (TY_Window_BattleEnemy_boostInstalled) return;
    if (
      !Imported.Olivia_OctoBattle ||
      !Olivia.OctoBattle.BoostPoint.Enabled ||
      !Olivia.OctoBattle.BoostPoint.LRButtons
    ) {
      return;
    }

    var cursorPagedown = Window_BattleEnemy.prototype.cursorPagedown;
    var cursorPageup = Window_BattleEnemy.prototype.cursorPageup;

    /**
     * Uses Page Down to boost during enemy target selection.
     *
     * @alias Window_BattleEnemy.prototype.cursorPagedown
     */
    Window_BattleEnemy.prototype.cursorPagedown = function () {
      TY_Window_BattleEnemy_callCursor(
        this,
        cursorPagedown,
        TY_Window_BattleEnemy_canAdjustBoost(this, 1),
      );
    };

    /**
     * Uses Page Up to unboost during enemy target selection.
     *
     * @alias Window_BattleEnemy.prototype.cursorPageup
     */
    Window_BattleEnemy.prototype.cursorPageup = function () {
      TY_Window_BattleEnemy_callCursor(
        this,
        cursorPageup,
        TY_Window_BattleEnemy_canAdjustBoost(this, -1),
      );
    };

    TY_Window_BattleEnemy_boostInstalled = true;
  };
  TY_Window_BattleEnemy_installBoostControl();

  //===============================================================
  // SceneManager
  //===============================================================

  /**
   * Opens up the the Chrome DevTools when pressing the F8 key.
   */
  SceneManager.showDevTools = function (event) {
    if (!event.ctrlKey && !event.altKey && event.keyCode === 119) {
      // F8
      nw.Window.get().showDevTools();
    }
  };

  /**
   * Allows using DevTools even during the deployed build.
   *
   * @alias SceneManager.onKeyDown
   */
  const TY_SceneManager_onKeyDown = SceneManager.onKeyDown;
  SceneManager.onKeyDown = function (event) {
    if (Utils.isNwjs()) {
      SceneManager.showDevTools(event);
    }
    TY_SceneManager_onKeyDown.call(this, event);
  };

  /**
   * Ensures the game window can be properly closed.
   *
   * NOTE: It seems Window.close() no longer works as intended after adding
   * hooks/callbacks to the the NW.js window "Close" listener.
   * This is a workaround for that.
   *
   * @alias SceneManager.terminate
   */
  const TY_SceneManager_terminate = SceneManager.terminate;
  SceneManager.terminate = function () {
    if (Utils.isNwjs()) {
      nw.App.quit();
    } else {
      TY_SceneManager_terminate.call(this);
    }
  };

  //===============================================================
  // BattleManager
  //===============================================================

  /**
   * BUGFIX: Ensures the battler exists and has actions before being forced to act.
   * NOTE: This bug fix is important in combating the "removeCurrentAction" of null.
   * NOTE: This is bug fix is ported from the RPG Maker MZ 1.7.0 update.
   * NOTE: Enemy forced actions are cleared and skipped during the opening turn.
   *
   * @alias BattleManager.forceAction
   */
  const TY_BattleManager_forceAction = BattleManager.forceAction;
  BattleManager.forceAction = function (battler) {
    if (battler && battler.isEnemy() && TY_PreBattleTurn_isOpening()) {
      battler.clearActions();
      battler.setActionState("waiting");
      return;
    }
    if (battler && battler.numActions() > 0) {
      TY_BattleManager_forceAction.call(this, battler);
    }
  };

  /**
   * BUGFIX: Equipment changes made during an extra turn consume that extra
   * turn instead of the actor's next normal turn.
   * NOTE: malcommandequip_edits adds a cooldown state to stop the actor from
   *       acting after changing equipment. Galv_ExAgiTurn skips onTurnEnd
   *       during extra turns, so the state would otherwise only expire at the
   *       end of the following normal turn.
   *
   * @alias BattleManager.endTurn
   */
  var TY_BattleManager_endTurn = BattleManager.endTurn;
  BattleManager.endTurn = function () {
    var isExtraTurn =
      typeof Galv !== "undefined" && Galv.EXTURN && Galv.EXTURN.active;
    TY_BattleManager_endTurn.call(this);
    if (!isExtraTurn || typeof Mal === "undefined" || !Mal.Param) return;

    var cooldownId = Number(Mal.Param.coolD) || 0;
    if (cooldownId <= 0) return;

    var actors = $gameParty.members();
    var removed = false;
    for (var i = 0; i < actors.length; i++) {
      var actor = actors[i];
      if (actor._exTurn && actor.isStateAffected(cooldownId)) {
        actor.removeState(cooldownId);
        actor.clearResult();
        removed = true;
      }
    }
    if (removed) this.refreshStatus();
  };

  //===============================================================
  // Battle Equipment Refresh
  //===============================================================

  /**
   * Runs a data-driven equipment refresh event immediately.
   * NOTE: These refresh events only contain immediate commands such as
   *       conditional branches, Change Skill and setBattlerImage.
   */
  var TY_EquipmentRefresh_runEvent = function (eventId) {
    var event = $dataCommonEvents[eventId];
    if (!event || !event.list) return;

    var interpreter = new Game_Interpreter();
    interpreter.setup(event.list);
    for (var step = 0; step < 100 && interpreter.isRunning(); step++) {
      if (interpreter._waitMode) break;
      interpreter.update();
    }
  };

  /**
   * BUGFIX: Refreshes the wrench skill immediately after a battle equipment
   * change.
   * NOTE: The game only swaps placeholder skill 387 for the actor's real
   *       Wrench Toss skill in Turn_end_phase. Galv_ExAgiTurn skips normal
   *       turn-end processing after an extra turn, so the usable skill would
   *       only be restored at the end of the following normal turn. Unequipping
   *       the pipe wrench restores the placeholder so the skill cannot be used
   *       without the weapon.
   */
  var TY_EquipmentRefresh_wrenchToss = function (actor) {
    if (actor.hasWeapon($dataWeapons[15])) {
      TY_EquipmentRefresh_runEvent(353);
      return;
    }

    var events = $dataCommonEvents;
    for (var i = 1; i < events.length; i++) {
      var event = events[i];
      if (!event || !event.name || event.name.indexOf("Wrench_toss_") !== 0) {
        continue;
      }
      for (var j = 0; j < event.list.length; j++) {
        var command = event.list[j];
        if (
          command.code === 318 &&
          command.parameters[0] === 0 &&
          command.parameters[1] === actor.actorId() &&
          command.parameters[2] === 1
        ) {
          var realSkillId = command.parameters[3];
          if (actor.isLearnedSkill(realSkillId)) {
            TY_EquipmentRefresh_runEvent(i);
          }
          return;
        }
      }
    }
  };

  /**
   * BUGFIX: Refreshes scripted battle appearance after an equipment change.
   * NOTE: Actor outfits are driven by parallel common events that call
   *       setBattlerImage from weapon checks. Those events only update on the
   *       map, so changing equipment in battle leaves the old battler image
   *       (for example, the pipe image) until the battle ends. Step only the
   *       active appearance events that update the changed actor.
   */
  var TY_EquipmentRefresh_appearance = function (actor) {
    if (!$gameMap || !$gameMap._commonEvents) return;

    var actorCall = new RegExp(
      "\\$gameActors\\.actor\\(0*" + actor.actorId() + "\\)\\.setBattlerImage",
    );
    var commonEvents = $gameMap._commonEvents;
    for (var i = 0; i < commonEvents.length; i++) {
      var commonEvent = commonEvents[i];
      var data = commonEvent.event();
      if (!data || !data.list) continue;

      var updatesActor = false;
      for (var j = 0; j < data.list.length; j++) {
        var command = data.list[j];
        if (
          command.code === 355 &&
          command.parameters &&
          actorCall.test(String(command.parameters[0]))
        ) {
          updatesActor = true;
          break;
        }
      }
      if (!updatesActor) continue;

      if (commonEvent._interpreter) {
        TY_EquipmentRefresh_runEvent(data.id);
      }
    }
  };

  /**
   * BUGFIX: Applies equipment-dependent skill and appearance updates as soon
   * as malcommandequip_edits commits an actual equipment change.
   *
   * @alias Scene_Battle.prototype.commandEquipmentCancel
   */
  var TY_Scene_Battle_commandEquipmentCancel =
    Scene_Battle.prototype.commandEquipmentCancel;
  Scene_Battle.prototype.commandEquipmentCancel = function () {
    var actor = BattleManager.actor();
    TY_Scene_Battle_commandEquipmentCancel.call(this);
    if (!actor || typeof Mal === "undefined" || !Mal.Param) return;

    var cooldownId = Number(Mal.Param.coolD) || 0;
    if (cooldownId <= 0 || !actor.isStateAffected(cooldownId)) return;

    TY_EquipmentRefresh_wrenchToss(actor);
    TY_EquipmentRefresh_appearance(actor);
  };

  //===============================================================
  // Boost Point
  //===============================================================

  if (
    typeof Olivia !== "undefined" &&
    Olivia.OctoBattle &&
    Olivia.OctoBattle.BoostPoint &&
    Olivia.OctoBattle.BoostPoint.Enabled
  ) {
    /**
     * BUGFIX: Prevents opening occupations from regenerating BP for free.
     * NOTE: FIRST_ATTACKS, En Garde and similar actions can end a forced turn
     *       while the troop turn count is still 0. Olivia_OctoBattle regenerates
     *       BP during onTurnEnd, which would grant a free point before the
     *       player's first normal turn. Keep the original turn-used reset, but
     *       skip the regeneration while the opening turn is being resolved.
     */
    var TY_Game_Battler_regenerateBp = Game_Battler.prototype.regenerateBp;
    Game_Battler.prototype.regenerateBp = function () {
      if ($gameTroop && $gameTroop.turnCount() === 0) {
        this._turnUsedBP = 0;
        return;
      }
      TY_Game_Battler_regenerateBp.call(this);
    };
  }

  //===============================================================
  // Pre-battle Turn
  //===============================================================

  var TY_PreBattleTurn_isOpening = function () {
    return !!(
      $gameTroop &&
      $gameTroop.turnCount() === 0 &&
      $gameParty &&
      $gameParty.inBattle()
    );
  };

  /**
   * BUGFIX: Prevents enemies from resolving turn-end effects during the
   * opening pre-battle turn.
   * NOTE: FIRST_ATTACKS, En Garde and similar actions resolve as a forced
   *       turn while the troop turn count is still 0. Enemy actions are never
   *       processed in that turn, but BattleManager.endTurn still calls
   *       onTurnEnd for every enemy. That prematurely advances enemy turn-end
   *       skills, passive states and regeneration before the first real turn.
   *       Skip the whole enemy turn-end hook for that opening turn only.
   */
  var TY_Game_Battler_onTurnEnd = Game_Battler.prototype.onTurnEnd;
  Game_Battler.prototype.onTurnEnd = function () {
    if (this.isEnemy() && TY_PreBattleTurn_isOpening()) {
      this.clearResult();
      return;
    }
    TY_Game_Battler_onTurnEnd.call(this);
  };

  /**
   * BUGFIX: Blocks every enemy action that reaches the action launcher during
   * the opening pre-battle turn.
   * NOTE: YEP already excludes enemies from normal turn order while the troop
   *       turn count is 0. This guard covers any remaining direct launch. It
   *       does not touch invokeCounterAttack or invokeMagicReflection, which
   *       resolve their reactions without calling startAction.
   *
   * @alias BattleManager.startAction
   */
  var TY_PreBattleTurn_BattleManager_startAction = BattleManager.startAction;
  BattleManager.startAction = function () {
    var subject = this._subject;
    if (subject && subject.isEnemy() && TY_PreBattleTurn_isOpening()) {
      this._canFollowUp = false;
      this._isFollowUp = false;
      this._followUpTargets = [];
      subject.clearActions();
      subject.setActionState("done");
      this.endAction();
      return;
    }
    TY_PreBattleTurn_BattleManager_startAction.call(this);
  };

  //===============================================================
  // Sprite_Character
  //===============================================================
  /**
   * BUGFIX: Prevents flickering of event sprites using character images
   *         when executing the "Change Tileset" map command.
   * NOTE: The engine used to rebind textures just because tilesetId changed
   *       even if the character image didn't.
   *       This fix ignores tilesetId for non‑tile events,
   *       only update when the actual image changes.
   *       Tile‑based events keep the original behavior, so nothing else breaks.
   */
  var _updateBitmap = Sprite_Character.prototype.updateBitmap;

  Sprite_Character.prototype.updateBitmap = function () {
    var tileId = this._character.tileId();

    if (tileId > 0) {
      _updateBitmap.call(this);
      return;
    }
    var characterName = this._character.characterName();
    var characterIndex = this._character.characterIndex();

    var isChanged =
      this._tileId !== tileId ||
      this._characterName !== characterName ||
      this._characterIndex !== characterIndex;

    if (isChanged) {
      var newBitmap = ImageManager.loadCharacter(characterName);
      this.bitmap = newBitmap;
      this._tileId = tileId;
      this._characterName = characterName;
      this._characterIndex = characterIndex;
      this._isBigCharacter = ImageManager.isBigCharacter(characterName);
    }
  };

  /**
   * BUGFIX: Prevents 1-2px seams between adjacent event sprites during fast scrolling.
   * NOTE: Floating-point positions cause sub-pixel rendering. Rounding to
   *       whole pixels fixes the gaps.
   */
  var TY_Sprite_Character_updatePosition =
    Sprite_Character.prototype.updatePosition;

  Sprite_Character.prototype.updatePosition = function () {
    TY_Sprite_Character_updatePosition.call(this);
    this.x = Math.round(this.x);
    this.y = Math.round(this.y);
  };

  //===============================================================
  // Tilemap
  //===============================================================

  /**
   * Align tilemap origin rounding with sprite rounding.
   * NOTE: ShaderTilemap used Math.floor() while sprites use Math.round().
   *       This mismatch caused relative drift. Now both use the same method.
   *       Also forces roundPixels to true for all map tilemaps.
   */
  if (ShaderTilemap) {
    var TY_ShaderTilemap_updateLayerPositions =
      ShaderTilemap.prototype._updateLayerPositions;
    ShaderTilemap.prototype._updateLayerPositions = function (startX, startY) {
      if (this.roundPixels) {
        var ox = Math.round(this.origin.x);
        var oy = Math.round(this.origin.y);
        this.lowerZLayer.position.x = startX * this._tileWidth - ox;
        this.lowerZLayer.position.y = startY * this._tileHeight - oy;
        this.upperZLayer.position.x = startX * this._tileWidth - ox;
        this.upperZLayer.position.y = startY * this._tileHeight - oy;
      } else {
        TY_ShaderTilemap_updateLayerPositions.call(this, startX, startY);
      }
    };
    ShaderTilemap.prototype.roundPixels = true;
  }

  if (Tilemap) {
    var TY_Tilemap_updateTransform = Tilemap.prototype.updateTransform;
    Tilemap.prototype.updateTransform = function () {
      var ox = this.origin.x,
        oy = this.origin.y;
      if (this.roundPixels) {
        this.origin.x = Math.round(ox);
        this.origin.y = Math.round(oy);
      }
      TY_Tilemap_updateTransform.call(this);
      this.origin.x = ox;
      this.origin.y = oy;
    };
    Tilemap.prototype.roundPixels = true;
  }

  //===============================================================
  // Scene_Menu
  //===============================================================

  /**
   * BUGFIX: Makes bust pictures visible when the menu opens.
   * NOTE: Bust pictures are loaded asynchronously,
   *       the bitmap's canvas can stay blank even after the source
   *       image has finished loading. Blank bitmaps are re-rasterized
   *       here, and still-loading bitmaps get a one-shot window
   *       refresh so they appear as soon as they are ready.
   *
   * @alias Scene_Menu.prototype.start
   */
  if (Imported.Galv_BustMenu) {
    var TY_Scene_Menu_start = Scene_Menu.prototype.start;
    Scene_Menu.prototype.start = function () {
      TY_Scene_Menu_start.call(this);

      var win = this._statusWindow;
      if (!win) return;

      var needsRefresh = false;
      var members = $gameParty.members();

      for (var i = 0; i < members.length; i++) {
        var actor = members[i];
        var bitmap = ImageManager.loadPicture(
          actor.faceName() + "_" + (actor.faceIndex() + 1),
        );

        if (bitmap._image && bitmap._image.complete) {
          if (!bitmap._tyBustRepaired) {
            bitmap._tyBustRepaired = true;
            bitmap._context.drawImage(bitmap._image, 0, 0);
            bitmap._setDirty();
            needsRefresh = true;
          }
        } else if (!bitmap._tyBustHooked) {
          bitmap._tyBustHooked = true;
          bitmap.addLoadListener(win.refresh.bind(win));
        }
      }

      if (needsRefresh) win.refresh();
    };
  }

  //===============================================================
  // Player Input Buffer
  //===============================================================

  var TY_PlayerInputBuffer_BUFFER_TIME = 300;
  var TY_PlayerInputBuffer_DIAGONAL_PAIR_WINDOW = 50;

  /**
   * Note: Installs the player input hooks after every plugin has loaded.
   */
  var TY_PlayerInputBuffer_install = function () {
    var TY_Game_Player_getInputDirection =
      Game_Player.prototype.getInputDirection;
    var TY_Game_Player_moveByInput = Game_Player.prototype.moveByInput;

    var TY_PlayerInputBuffer_move = function (player, direction) {
      TY_PlayerInputBuffer_clearPending();
      TY_PlayerInputBuffer_suppliedDirection = direction;

      try {
        TY_Game_Player_moveByInput.call(player);
      } finally {
        TY_PlayerInputBuffer_suppliedDirection = 0;
      }
    };

    /**
     * NOTE: SF_DiagonalSlide reads this before moving.
     *
     * @alias Game_Player.prototype.getInputDirection
     */
    Game_Player.prototype.getInputDirection = function () {
      if (TY_PlayerInputBuffer_suppliedDirection > 0) {
        return TY_PlayerInputBuffer_suppliedDirection;
      }

      return TY_Game_Player_getInputDirection.call(this);
    };

    /**
     * BUGFIX: RMMV ignores input received while the current grid step moves.
     *
     * @alias Game_Player.prototype.moveByInput
     */
    Game_Player.prototype.moveByInput = function () {
      if (!this.canMove()) {
        TY_PlayerInputBuffer_clearPending();
        TY_Game_Player_moveByInput.call(this);
        return;
      }

      if (this.isMoving()) {
        TY_Game_Player_moveByInput.call(this);
        return;
      }

      var now = performance.now();
      var live = TY_Game_Player_getInputDirection.call(this);
      var pending = TY_PlayerInputBuffer_direction;
      var usable = pending > 0 && now <= TY_PlayerInputBuffer_expiresAt;
      var augment =
        live > 0 &&
        live !== pending &&
        TY_PlayerInputBuffer_canExtendLive(pending, live);

      if (usable && (live === 0 || augment)) {
        TY_PlayerInputBuffer_move(this, pending);
        return;
      }

      TY_PlayerInputBuffer_clearPending();
      TY_Game_Player_moveByInput.call(this);
    };
  };

  var TY_PlayerInputBuffer_canExtendLive = function (diagonal, live) {
    if (diagonal <= 0 || diagonal % 2 === 0) return false;

    if (live === 6) return diagonal === 3 || diagonal === 9;
    if (live === 4) return diagonal === 1 || diagonal === 7;
    if (live === 2) return diagonal === 1 || diagonal === 3;
    if (live === 8) return diagonal === 7 || diagonal === 9;
    return false;
  };

  var TY_PlayerInputBuffer_heldDirection = function () {
    var x = 0;
    var y = 0;

    Object.keys(TY_PlayerInputBuffer_keys).forEach(function (key) {
      var action = TY_PlayerInputBuffer_keys[key].action;
      if (action === "left") x--;
      if (action === "right") x++;
      if (action === "up") y--;
      if (action === "down") y++;
    });

    x = x.clamp(-1, 1);
    y = y.clamp(-1, 1);
    if (x === 0 && y === 0) return 0;

    if (
      x !== 0 &&
      y !== 0 &&
      typeof $gamePlayer.isDiagonalEnabled === "function" &&
      !$gamePlayer.isDiagonalEnabled()
    ) {
      if (Input._preferredAxis === "x") y = 0;
      else x = 0;
    }

    return 5 - y * 3 + x;
  };

  var TY_PlayerInputBuffer_remember = function () {
    var direction = TY_PlayerInputBuffer_heldDirection();
    if (direction <= 0) return;

    TY_PlayerInputBuffer_direction = direction;
    TY_PlayerInputBuffer_expiresAt =
      performance.now() + TY_PlayerInputBuffer_BUFFER_TIME;
  };

  var TY_PlayerInputBuffer_commitHeldKeys = function () {
    if (!$gamePlayer || !$gamePlayer.isMoving()) return;

    Object.keys(TY_PlayerInputBuffer_keys).forEach(function (key) {
      TY_PlayerInputBuffer_keys[key].committed = true;
    });
  };

  var TY_PlayerInputBuffer_onKeyDown = function (event) {
    var action = Input.keyMapper ? Input.keyMapper[event.keyCode] : "";
    var isDirection =
      action === "up" ||
      action === "down" ||
      action === "left" ||
      action === "right";

    if (!isDirection || event.repeat) return;

    TY_PlayerInputBuffer_commitHeldKeys();
    TY_PlayerInputBuffer_keys[event.keyCode] = {
      action: action,
      pressedAt: performance.now(),
      committed: false,
    };

    if (TY_PlayerInputBuffer_canCapture()) TY_PlayerInputBuffer_remember();
  };

  var TY_PlayerInputBuffer_onKeyUp = function (event) {
    TY_PlayerInputBuffer_commitHeldKeys();

    var entry = TY_PlayerInputBuffer_keys[event.keyCode];
    delete TY_PlayerInputBuffer_keys[event.keyCode];

    if (!entry || !TY_PlayerInputBuffer_canCapture()) return;

    var pairedDiagonal = Object.keys(TY_PlayerInputBuffer_keys).some(
      function (key) {
        var other = TY_PlayerInputBuffer_keys[key];
        return (
          !entry.committed &&
          !other.committed &&
          Math.abs(other.pressedAt - entry.pressedAt) <=
            TY_PlayerInputBuffer_DIAGONAL_PAIR_WINDOW
        );
      },
    );

    if (pairedDiagonal) return;

    var newestRemaining = Object.keys(TY_PlayerInputBuffer_keys).reduce(
      function (newest, key) {
        return Math.max(newest, TY_PlayerInputBuffer_keys[key].pressedAt);
      },
      -Infinity,
    );

    if (newestRemaining === -Infinity || entry.pressedAt <= newestRemaining) {
      TY_PlayerInputBuffer_remember();
    }
  };

  var TY_PlayerInputBuffer_canCapture = function () {
    return !!(
      SceneManager._scene instanceof Scene_Map &&
      $gamePlayer &&
      $gamePlayer.canMove()
    );
  };

  var TY_PlayerInputBuffer_clearPending = function () {
    TY_PlayerInputBuffer_direction = 0;
    TY_PlayerInputBuffer_expiresAt = 0;
  };

  var TY_PlayerInputBuffer_clear = function () {
    TY_PlayerInputBuffer_keys = {};
    TY_PlayerInputBuffer_clearPending();
  };

  var TY_Scene_Boot_start_inputBuffer = Scene_Boot.prototype.start;

  Scene_Boot.prototype.start = function () {
    TY_PlayerInputBuffer_install();
    TY_Window_BattleEnemy_installBoostControl();
    TY_Scene_Boot_start_inputBuffer.call(this);
  };

  window.addEventListener("keydown", TY_PlayerInputBuffer_onKeyDown, true);
  window.addEventListener("keyup", TY_PlayerInputBuffer_onKeyUp, true);
  window.addEventListener("blur", TY_PlayerInputBuffer_clear);
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) TY_PlayerInputBuffer_clear();
  });

  var TY_PlayerInputBuffer_keys = {};
  var TY_PlayerInputBuffer_direction = 0;
  var TY_PlayerInputBuffer_expiresAt = 0;
  var TY_PlayerInputBuffer_suppliedDirection = 0;

  //==========================================================
  // End of File
  //==========================================================
})(TY.terminaTweaks);
