import {
    _decorator, Animation, Button, Color, Component, Graphics, instantiate,
    isValid, Label, Node, Prefab, ProgressBar, Sprite, SpriteFrame, UITransform, view,
} from 'cc';
import { eCCharacterID, eCharPlace } from './BaseDef';
import { CCharactersData } from './CharacatersData';
import { CCharacter } from './character/character';
import { CustomEvent, UniEvent } from './common/CustomEvent';
import { ItemConsumeEffect } from './common/ItemConsumeEffect';
import { gameStateMgr } from './GameStateMgr';
import { CGlobalData } from './GlobalData';
import { CItem, ItemUseCooldowns } from './Item';
import { MonstersData } from './config/Monsters';
import { invasionState } from './InvasionState';
import { TrainingResult } from './Protocol';
import { CResManager } from './ResManager';
import { FeedAbsorbEffect } from './room/FeedAbsorbEffect';
import { previewTraining, trainingLevelCap, trainingLevelCost } from './Training';
import { UIItem } from './UIItem';

const { ccclass, property } = _decorator;
const GOLD = new Color(255, 225, 136);
const GREEN = new Color(145, 255, 136);
const SKILL_LEVELS = [10, 20, 30];
const STATS = ['HP', 'MP', 'ATK', 'DEF', 'MDF', 'INT', 'SPD', 'LCA'] as const;
@ccclass('CTrainPanel')
export class CTrainPanel extends Component {
    @property(Node) content: Node = null;
    @property(Graphics) backdrop: Graphics = null;
    @property(Node) role: Node = null;
    @property(Sprite) portrait: Sprite = null;
    @property(Label) nameText: Label = null;
    @property(Label) levelText: Label = null;
    @property(Label) expText: Label = null;
    @property(Label) capText: Label = null;
    @property(Sprite) expBar: Sprite = null;
    @property(Label) quantityText: Label = null;
    @property(Label) gainText: Label = null;
    @property(Label) itemName: Label = null;
    @property(Button) minus: Button = null;
    @property(Button) plus: Button = null;
    @property(Button) use: Button = null;
    @property(Animation) selectionAnimation: Animation = null;
    @property([Button]) avatarButtons: Button[] = [];
    @property([Sprite]) avatarIcons: Sprite[] = [];
    @property([Node]) avatarBorders: Node[] = [];
    @property([Button]) itemButtons: Button[] = [];
    @property([UIItem]) itemViews: UIItem[] = [];
    @property([Label]) statLabels: Label[] = [];
    @property([ProgressBar]) statBars: ProgressBar[] = [];
    @property([Node]) skillLocks: Node[] = [];
    @property([Label]) skillLabels: Label[] = [];
    @property(Prefab) private itemPrefab: Prefab = null;
    @property(Prefab) private itemConsumeEffectPrefab: Prefab = null;
    @property(Prefab) private feedAbsorbEffectPrefab: Prefab = null;

    private roster: eCCharacterID[] = [];
    private items: CItem[] = [];
    private selectedCharacter: eCCharacterID = eCCharacterID.eciNone;
    private selectedItem = 0;
    private quantity = 1;
    private submitting = false;
    private unsubscribe: () => void;
    private readonly itemCooldowns = new ItemUseCooldowns();
    private readonly itemEffects = new Map<number, ItemConsumeEffect>();
    private absorbEffect: FeedAbsorbEffect = null;
    private pendingAbsorbFor = eCCharacterID.eciNone;

    protected onLoad() {
        const maskTemplate = this.itemPrefab?.data.getChildByName('mask');
        if (!maskTemplate) return;
        for (const slot of this.itemViews) {
            if (slot.node.getChildByName('mask')) continue;
            const mask = instantiate(maskTemplate);
            mask.layer = slot.node.layer;
            mask.parent = slot.node;
        }
    }

    open() {
        this.node.active = true;
        this.resize();
        this.refresh();
    }

    close() {
        this.node.active = false;
    }

    protected onEnable() {
        this.unsubscribe = gameStateMgr.onState(() => this.refresh());
        view.on('canvas-resize', this.resize, this);
    }

    protected onDisable() {
        this.unsubscribe?.();
        view.off('canvas-resize', this.resize, this);
        this.selectionAnimation?.stop();
        this.absorbEffect?.stop();
        this.pendingAbsorbFor = eCCharacterID.eciNone;
        this.itemEffects.clear();
    }

    update() {
        if (!this.itemCooldowns.active && !this.itemEffects.size) return;
        const now = Date.now();
        const cooldownExpired = this.itemCooldowns.prune(now);
        for (const [id, effect] of this.itemEffects) {
            if (!isValid(effect.node, true)) this.itemEffects.delete(id);
        }
        if (this.items.some(item => !this.shouldShowItem(item, now))) this.refreshItems(now);
        else {
            this.refreshItemCooldowns(now);
            if (cooldownExpired) this.refreshUseButton(now);
        }
    }

    private resize() {
        const size = view.getVisibleSize();
        this.node.getComponent(UITransform).setContentSize(size);
        this.backdrop.clear();
        this.backdrop.rect(-size.width / 2, -size.height / 2, size.width, size.height);
        this.backdrop.fill();
        const design = this.content.getComponent(UITransform).contentSize;
        const scale = Math.min(size.width / design.width, size.height / design.height);
        this.content.setScale(scale, scale, 1);
    }

    private refresh(now: number = Date.now()) {
        const data = CGlobalData.instance;
        this.roster = [data.nCurDemonKingCharId];
        data.foreachMonsters(character => {
            if (character.Level > 0) this.roster.push(character.ID);
        });
        if (this.roster.indexOf(this.selectedCharacter) < 0) this.selectedCharacter = this.roster[0];
        this.avatarButtons.forEach((button, i) => {
            const id = this.roster[i];
            button.node.active = id !== undefined;
            button.interactable = !this.submitting;
            this.avatarIcons[i].spriteFrame = id === undefined ? null : this.getPortrait(id);
            this.avatarBorders[i].active = id === this.selectedCharacter;
        });

        const id = this.selectedCharacter;
        const level = data.getMonsterLevel(id);
        const character = CCharactersData.instance.GetCharData(id, level);
        this.nameText.string = character.Name;
        this.portrait.spriteFrame = this.getPortrait(id);
        this.showRole(id);
        this.statLabels.forEach((label, i) => {
            const bar = this.statBars[i];
            const key = STATS[i];
            const max = key === 'HP' ? 9999 : 999;
            label.string = `${key}: ${character[key]}`;
            bar.progress = Math.max(0, Math.min(1, character[key] / max));
        });
        this.skillLabels.forEach((label, i) => {
            const lock = this.skillLocks[i];
            const unlock = SKILL_LEVELS[i];
            lock.active = unlock === undefined || level < unlock;
            label.string = unlock === undefined ? '' : `LV ${unlock}`;
            label.color = lock.active ? GOLD : GREEN;
        });

        this.refreshItems(now);
    }

    private shouldShowItem(item: CItem, now: number): boolean {
        // Keep the last consumed copy in its slot while the request or its effects are still visible.
        return item.itemNum > 0 || (this.submitting && item.id === this.selectedItem)
            || this.itemCooldowns.progress(item.id, now) > 0 || this.itemEffects.has(item.id);
    }

    private refreshItems(now: number = Date.now()) {
        this.items = Array.from(CGlobalData.instance.mgrItem.mapItems.values())
            .filter(item => item.expCfg && this.shouldShowItem(item, now)).sort((a, b) => a.id - b.id);
        if (!this.items.some(item => item.id === this.selectedItem)) {
            this.selectedItem = this.items[0]?.id || 0;
            this.quantity = 1;
        }
        this.itemButtons.forEach((button, i) => {
            const item = this.items[i];
            button.interactable = !!item && item.itemNum > 0 && !this.submitting;
            this.itemViews[i].loadItem(item);
        });
        this.refreshItemCooldowns(now);
        this.refreshSelection(now);
    }

    private refreshItemCooldowns(now: number) {
        this.itemViews.forEach((slot, i) => {
            const item = this.items[i];
            slot.setCooldownProgress(item ? this.itemCooldowns.progress(item.id, now) : 0);
        });
    }

    private shownRole: eCCharacterID = eCCharacterID.eciNone;
    private previewVersion = 0;

    private getPortrait(id: eCCharacterID): SpriteFrame {
        const head = MonstersData[id].Head;
        const name = head.toLowerCase();
        const resources = CResManager.instance;
        return resources.getImg(head) || resources.getImg(name === 'eyetyrant' ? 'tyarnt' : name);
    }

    private showRole(id: eCCharacterID) {
        if (this.shownRole === id) return;
        this.absorbEffect?.stop();
        this.pendingAbsorbFor = eCCharacterID.eciNone;
        this.shownRole = id;
        const version = ++this.previewVersion;
        for (const child of [...this.role.children]) {
            child.removeFromParent();
            child.destroy();
        }
        void CResManager.instance.getAsyncCharPrefab(id).then(prefab => {
            if (!isValid(this, true) || this.previewVersion !== version) return;
            const model = instantiate(prefab);
            const character = model.getComponent(CCharacter);
            character?.SetPlace(eCharPlace.ecpShow);
            model.parent = this.role;
            if (model.activeInHierarchy) {
                character?.playStand();
                if (this.pendingAbsorbFor === id) this.playRoleAbsorbEffect(id);
            }
        }).catch(error => {
            if (isValid(this, true) && this.previewVersion === version) this.shownRole = eCCharacterID.eciNone;
            console.warn('Train character preview failed', id, error);
        });
    }

    private get selection() {
        const data = CGlobalData.instance;
        const id = this.selectedCharacter;
        const level = data.getMonsterLevel(id);
        const exp = data.getMonsterExp(id);
        const skelly = id === data.nCurDemonKingCharId;
        const cap = trainingLevelCap(skelly ? data.dataFeed.mutLevel : undefined);
        const index = this.items.findIndex(item => item.id === this.selectedItem);
        const item = this.items[index];
        const limit = previewTraining(level, exp, cap, item?.expCfg.add_exp || 0, item?.itemNum || 0).count;
        return { id, level, exp, cap, skelly, index, item, limit };
    }

    private refreshSelection(now: number = Date.now()) {
        const { level, exp, cap, skelly, index, item, limit } = this.selection;
        const next = level < cap ? trainingLevelCost(level) : 0;
        this.expBar.fillRange = next > 0 ? Math.min(1, exp / next) : 1;
        this.expText.string = next > 0 ? `EXP ${exp} / ${next}` : 'EXP MAX';
        this.levelText.string = `LV ${level} / ${cap}`;
        const stage = CGlobalData.instance.dataFeed.mutLevel;
        this.capText.string = skelly && cap < 50 && level >= cap
            ? `MUTATION STAGE ${stage + 1} UNLOCKS LV ${cap + 10}` : '';
        const choice = this.selectionAnimation.node;
        choice.active = index >= 0;
        if (index >= 0) {
            choice.setPosition(this.itemButtons[index].node.position);
            const clip = this.selectionAnimation.defaultClip;
            if (!this.selectionAnimation.getState(clip.name)?.isPlaying) this.selectionAnimation.play(clip.name);
        }
        this.quantity = Math.max(0, Math.min(limit, this.quantity || 1));
        this.quantityText.string = String(this.quantity);
        this.gainText.string = String(previewTraining(level, exp, cap, item?.expCfg.add_exp || 0, this.quantity).gained);
        this.itemName.string = item?.expCfg.item_name || 'NO EXP ITEMS';
        this.minus.interactable = !this.submitting && this.quantity > 1;
        this.plus.interactable = !this.submitting && this.quantity < limit;
        this.refreshUseButton(now);
        for (const control of [this.minus, this.plus]) {
            control.node.getComponent(Sprite).grayscale = !control.interactable;
        }
    }

    private refreshUseButton(now: number) {
        this.use.interactable = !this.submitting && !invasionState.locked && this.quantity > 0
            && this.itemCooldowns.progress(this.selectedItem, now) === 0;
        this.use.node.getComponent(Sprite).grayscale = !this.use.interactable;
    }

    private playRoleAbsorbEffect(id: eCCharacterID) {
        if (id !== this.selectedCharacter || !this.role.activeInHierarchy) return;
        const character = this.role.children[0];
        if (!character) {
            this.pendingAbsorbFor = id;
            return;
        }
        this.pendingAbsorbFor = eCCharacterID.eciNone;
        const model = character.getChildByName('char')?.getComponent(UITransform);
        this.absorbEffect = FeedAbsorbEffect.playOn(this.feedAbsorbEffectPrefab, this.role, model, this.absorbEffect);
    }

    private playItemConsumeEffect(id: number) {
        const index = this.items.findIndex(item => item.id === id);
        const icon = this.itemViews[index]?.iconNode?.getComponent(UITransform);
        const layer = this.content.getComponent(UITransform);
        const effect = ItemConsumeEffect.playOn(this.itemConsumeEffectPrefab, layer, icon);
        if (effect) this.itemEffects.set(id, effect);
    }

    onSelectAvatar(_event: unknown, slot: string) {
        const id = this.roster[Number(slot)];
        if (id === undefined || this.submitting) return;
        this.selectedCharacter = id;
        this.quantity = 1;
        this.refresh();
    }

    onSelectItem(_event: unknown, slot: string) {
        const item = this.items[Number(slot)];
        if (!item || item.itemNum < 1 || this.submitting) return;
        this.selectedItem = item.id;
        this.quantity = 1;
        this.refreshSelection();
    }

    onAdjustQuantity(_event: unknown, step: string) {
        this.quantity += Number(step);
        this.refreshSelection();
    }

    async submit() {
        const { id, level, exp, cap, item, limit } = this.selection;
        const now = Date.now();
        const count = this.quantity;
        if (!item || count < 1 || count > limit || this.submitting || invasionState.locked
            || this.itemCooldowns.progress(item.id, now) > 0) return;
        this.submitting = true;
        this.itemCooldowns.start(item.id, now);
        try {
            this.refresh(now);
            if (gameStateMgr.online) {
                const result = await gameStateMgr.operation<TrainingResult>('monster-use-exp',
                    { monster_id: id, item_id: item.id, count });
                if (!result.ok || !isValid(this)) return;
                if (result.result.new_level > result.result.old_level) {
                    this.node.dispatchEvent(new CustomEvent(UniEvent.on_pop_tips, true,
                        { tips: `${MonstersData[id].Name} LV ${result.result.new_level}` }));
                }
            } else {
                const data = CGlobalData.instance;
                const preview = previewTraining(level, exp, cap, item.expCfg.add_exp, count);
                item.itemNum -= preview.count;
                data.setMonsterLevel(id, preview.level);
                data.setMonsterExp(id, preview.exp);
            }
            if (isValid(this, true)) {
                this.playItemConsumeEffect(item.id);
                this.playRoleAbsorbEffect(id);
                this.node.dispatchEvent(new CustomEvent(UniEvent.on_refresh_charInfo, true, { charID: id }));
            }
        } finally {
            if (isValid(this)) {
                this.submitting = false;
                if (this.node.activeInHierarchy) this.refresh();
            }
        }
    }

}
