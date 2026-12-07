/** 自动生成 TS 配置 */

export interface ITroop_Upgrades {
    readonly BaseUnitID: number;
    readonly Level: number;
    readonly Cost_Gold: number;
    readonly Cost_Gem: number;
    readonly SpriteName: string;
    readonly UpgradeID: number;
}

export const Troop_UpgradesData: Record<string | number, ITroop_Upgrades> = {
    910: {
        "BaseUnitID": 910,
        "Level": 1,
        "Cost_Gold": 0,
        "Cost_Gem": 0,
        "SpriteName": "skullSoldier",
        "UpgradeID": 910
    },
    911: {
        "BaseUnitID": 911,
        "Level": 2,
        "Cost_Gold": 10000,
        "Cost_Gem": 1000,
        "SpriteName": "skullSoldier2",
        "UpgradeID": 911
    },
    912: {
        "BaseUnitID": 912,
        "Level": 3,
        "Cost_Gold": 25000,
        "Cost_Gem": 3000,
        "SpriteName": "skullSoldier3",
        "UpgradeID": 912
    },
    920: {
        "BaseUnitID": 920,
        "Level": 1,
        "Cost_Gold": 0,
        "Cost_Gem": 0,
        "SpriteName": "skullArcher",
        "UpgradeID": 920
    },
    921: {
        "BaseUnitID": 921,
        "Level": 2,
        "Cost_Gold": 12000,
        "Cost_Gem": 1500,
        "SpriteName": "skullArcher2",
        "UpgradeID": 921
    },
    922: {
        "BaseUnitID": 922,
        "Level": 3,
        "Cost_Gold": 30000,
        "Cost_Gem": 4000,
        "SpriteName": "skullArcher3",
        "UpgradeID": 922
    },
    930: {
        "BaseUnitID": 930,
        "Level": 1,
        "Cost_Gold": 0,
        "Cost_Gem": 0,
        "SpriteName": "skullMage",
        "UpgradeID": 930
    },
    931: {
        "BaseUnitID": 931,
        "Level": 2,
        "Cost_Gold": 15000,
        "Cost_Gem": 2000,
        "SpriteName": "skullMage2",
        "UpgradeID": 931
    },
    932: {
        "BaseUnitID": 932,
        "Level": 3,
        "Cost_Gold": 35000,
        "Cost_Gem": 4500,
        "SpriteName": "skullMage3",
        "UpgradeID": 932
    }
};
