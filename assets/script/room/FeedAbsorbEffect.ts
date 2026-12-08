import { _decorator, Component, instantiate, Node, ParticleSystem2D, Prefab, UITransform, Vec3 } from 'cc';

const { ccclass, property } = _decorator;

@ccclass('FeedAbsorbEffect')
export class FeedAbsorbEffect extends Component {
    @property(ParticleSystem2D)
    private converge: ParticleSystem2D = null;

    @property(ParticleSystem2D)
    private flash: ParticleSystem2D = null;

    @property(ParticleSystem2D)
    private burst: ParticleSystem2D = null;

    @property(ParticleSystem2D)
    private drift: ParticleSystem2D = null;

    private emissionSettings = new Map<ParticleSystem2D, { duration: number; rate: number }>();

    public static playOn(prefab: Prefab, role: Node, model: UITransform, effect: FeedAbsorbEffect): FeedAbsorbEffect {
        const layer = role?.parent?.getComponent(UITransform);
        if (!role?.activeInHierarchy || !layer || !prefab) return effect;

        if (!effect) {
            const node = instantiate(prefab);
            node.walk(child => { child.layer = layer.node.layer; });
            node.parent = layer.node;
            effect = node.getComponent(FeedAbsorbEffect);
        }
        const node = effect.node;
        if (model) {
            const center = new Vec3((0.5 - model.anchorX) * model.width, (0.5 - model.anchorY) * model.height, 0);
            node.setPosition(layer.convertToNodeSpaceAR(model.convertToWorldSpaceAR(center)));
            const scale = Math.max(0.8, Math.min(1.4, model.height / 110));
            node.setScale(scale, scale, 1);
        } else {
            node.setPosition(role.position.x, role.position.y + 55, role.position.z);
            node.setScale(1, 1, 1);
        }
        effect.play();
        return effect;
    }

    public play(): void {
        this.stop();
        this.playEmitter(this.converge);
        this.scheduleOnce(() => {
            this.playEmitter(this.flash);
            this.playEmitter(this.burst);
        }, 0.53);
        this.scheduleOnce(() => this.playEmitter(this.drift), 0.95);
        this.scheduleOnce(() => this.stop(), 2);
    }

    private playEmitter(emitter: ParticleSystem2D): void {
        const settings = { duration: emitter.duration, rate: emitter.emissionRate };
        this.emissionSettings.set(emitter, settings);
        // Keep existing particles visible after emission ends so they can fade out.
        emitter.duration = -1;
        emitter.resetSystem();
        this.scheduleOnce(() => { emitter.emissionRate = 0; }, settings.duration);
    }

    public stop(): void {
        this.unscheduleAllCallbacks();
        for (const emitter of [this.converge, this.flash, this.burst, this.drift]) {
            const settings = this.emissionSettings.get(emitter);
            if (settings) {
                emitter.duration = settings.duration;
                emitter.emissionRate = settings.rate;
            }
            emitter.resetSystem();
            emitter.stopSystem();
        }
        this.emissionSettings.clear();
    }

    protected onDisable(): void {
        this.stop();
    }
}
