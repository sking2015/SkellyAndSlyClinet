import { Lord_Level_ConfigData } from './config/Lord_Level_Config';

export function trainingLevelCap(mutationStage?: number): number {
    return mutationStage === undefined ? 50 : Math.min(50, (mutationStage + 1) * 10);
}

export function trainingLevelCost(level: number): number {
    return Lord_Level_ConfigData[level]?.Exp_Required || 0;
}

export function previewTraining(level: number, exp: number, cap: number, perItem: number, requested: number) {
    let remaining = 0;
    for (let next = level; next < cap; next++) {
        const cost = trainingLevelCost(next);
        if (cost <= 0) return { level, exp, count: 0, gained: 0 };
        remaining += cost;
    }
    if (remaining <= exp || perItem <= 0 || requested <= 0) {
        return { level, exp, count: 0, gained: 0 };
    }
    const count = Math.min(requested, Math.ceil((remaining - exp) / perItem));
    const gained = Math.min(remaining - exp, count * perItem);
    exp += gained;
    while (level < cap && exp >= trainingLevelCost(level)) {
        exp -= trainingLevelCost(level);
        level++;
    }
    return { level, exp, count, gained };
}
