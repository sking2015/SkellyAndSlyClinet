import { _decorator, Color, Component, instantiate, isValid, ParticleSystem2D, Prefab, UITransform, Vec3 } from 'cc';

const { ccclass, property } = _decorator;

export interface ItemConsumeEffectOptions {
    scale?: number;
    range?: number;
    color?: Color;
}

@ccclass('ItemConsumeEffect')
export class ItemConsumeEffect extends Component {
    @property([ParticleSystem2D])
    private emitters: ParticleSystem2D[] = [];

    @property({ min: 0.1, tooltip: 'Lifetime of the effect instance in seconds' })
    private lifetime = 0.55;

    private playing = false;

    /** Play at the visible center of a UI element, using a layer above the item. */
    public static playOn(prefab: Prefab, layer: UITransform, target: UITransform, options?: ItemConsumeEffectOptions): ItemConsumeEffect | null {
        if (!target?.node.activeInHierarchy || !layer?.node.activeInHierarchy) return null;
        const center = new Vec3((0.5 - target.anchorX) * target.width, (0.5 - target.anchorY) * target.height, 0);
        return this.playAt(prefab, layer, layer.convertToNodeSpaceAR(target.convertToWorldSpaceAR(center)), options);
    }

    /** The position is in the layer's local UI coordinates. */
    public static playAt(prefab: Prefab, layer: UITransform, position: Vec3, options: ItemConsumeEffectOptions = {}): ItemConsumeEffect | null {
        if (!prefab || !layer?.node.activeInHierarchy) return null;
        const node = instantiate(prefab);
        const effect = node.getComponent(ItemConsumeEffect);
        if (!effect) {
            node.destroy();
            return null;
        }

        const scale = options.scale ?? 1;
        node.layer = layer.node.layer;
        node.setPosition(position);
        node.setScale(scale, scale, 1);
        node.parent = layer.node;
        effect.play(options);
        return effect;
    }

    private play({ range = 1, color }: ItemConsumeEffectOptions): void {
        this.playing = true;
        for (const emitter of this.emitters) {
            emitter.node.layer = this.node.layer;
            emitter.speed *= range;
            emitter.speedVar *= range;
            emitter.gravity.multiplyScalar(range);
            emitter.sourcePos.multiplyScalar(range);
            emitter.posVar.multiplyScalar(range);
            emitter.radialAccel *= range;
            emitter.radialAccelVar *= range;
            emitter.tangentialAccel *= range;
            emitter.tangentialAccelVar *= range;
            if (color) {
                emitter.startColor = this.tint(emitter.startColor, color);
                emitter.endColor = this.tint(emitter.endColor, color);
            }

            // Stop emission separately so existing fragments keep rendering as they fade.
            const emissionTime = emitter.duration;
            emitter.duration = -1;
            emitter.resetSystem();
            if (emissionTime >= 0 && emissionTime < this.lifetime) {
                this.scheduleOnce(() => { emitter.emissionRate = 0; }, emissionTime);
            }
        }
        this.scheduleOnce(this.finish, this.lifetime);
    }

    private tint(base: Color, color: Color): Color {
        const brightness = Math.max(base.r, base.g, base.b) / 255;
        return new Color(color.r * brightness, color.g * brightness, color.b * brightness, base.a * color.a / 255);
    }

    private finish(): void {
        this.playing = false;
        if (isValid(this.node, true)) this.node.destroy();
    }

    protected onDisable(): void {
        if (this.playing) this.finish();
    }
}
