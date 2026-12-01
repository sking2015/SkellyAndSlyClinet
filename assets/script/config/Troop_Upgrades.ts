/** 自动生成 TS 配置 */

export interface ITroop_Upgrades {
    readonly BaseUnitID: number;
    readonly Level: number;
    readonly Cost_Gold: number;
    readonly Cost_Gem: number;
    readonly HP: number;
    readonly Attack: number;
    readonly Defense: number;
    readonly SpriteName: string;
}

export const Troop_UpgradesData: Record<string | number, ITroop_Upgrades> = {
    901: {
        "BaseUnitID": 901,
        "Level": 3,
        "Cost_Gold": 25000,
        "Cost_Gem": 3000,
        "HP": 2630,
        "Attack": 270,
        "Defense": 270,
        "SpriteName": "skullSoldier_Lv50"
    },
    902: {
        "BaseUnitID": 902,
        "Level": 3,
        "Cost_Gold": 28000,
        "Cost_Gem": 3500,
        "HP": 2110,
        "Attack": 324,
        "Defense": 214,
        "SpriteName": "skullSoldier2_Lv50"
    },
    903: {
        "BaseUnitID": 903,
        "Level": 3,
        "Cost_Gold": 30000,
        "Cost_Gem": 4000,
        "HP": 1688,
        "Attack": 378,
        "Defense": 110,
        "SpriteName": "skullArcher_Lv50"
    },
    904: {
        "BaseUnitID": 904,
        "Level": 3,
        "Cost_Gold": 35000,
        "Cost_Gem": 4500,
        "HP": 1845,
        "Attack": 162,
        "Defense": 162,
        "SpriteName": "skullMage_Lv50"
    },
    905: {
        "BaseUnitID": 905,
        "Level": 3,
        "Cost_Gold": 50000,
        "Cost_Gem": 6000,
        "HP": 1585,
        "Attack": 110,
        "Defense": 108,
        "SpriteName": "skullMage2_Lv50"
    },
    906: {
        "BaseUnitID": 906,
        "Level": 3,
        "Cost_Gold": 32000,
        "Cost_Gem": 4200,
        "HP": 1791,
        "Attack": 432,
        "Defense": 161,
        "SpriteName": "skullArcher2_Lv50"
    }
};
