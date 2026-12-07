import { _decorator, Component, ParticleSystem2D } from 'cc';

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
