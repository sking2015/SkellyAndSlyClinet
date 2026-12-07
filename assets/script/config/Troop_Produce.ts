/** 自动生成 TS 配置 */

export interface ITroop_Produce {
    readonly UnitID: number;
    readonly Name: string;
    readonly UnitClass: string;
    readonly Cost_Gold: number;
    readonly Cost_Metal: number;
    readonly TrainTime: number;
    readonly Base_HP: number;
    readonly Base_Attack: number;
    readonly Base_Defense: number;
    readonly Description: string;
}

export const Troop_ProduceData: Record<string | number, ITroop_Produce> = {
    910: {
        "UnitID": 910,
        "Name": "重装近战卫兵",
        "UnitClass": "Melee",
        "Cost_Gold": 50,
        "Cost_Metal": 150,
        "TrainTime": 0,
        "Base_HP": 180,
        "Base_Attack": 25,
        "Base_Defense": 25,
        "Description": "Heavy armored frontline guard. Absorbs incoming damage."
    },
    911: {
        "UnitID": 911,
        "Name": "长矛中距卫兵",
        "UnitClass": "Melee",
        "Cost_Gold": 100,
        "Cost_Metal": 300,
        "TrainTime": 0,
        "Base_HP": 1380,
        "Base_Attack": 145,
        "Base_Defense": 145,
        "Description": "Mid-range spear guard. Thrusts across the line."
    },
    912: {
        "UnitID": 912,
        "Name": "重装近战卫兵",
        "UnitClass": "Melee",
        "Cost_Gold": 200,
        "Cost_Metal": 500,
        "TrainTime": 0,
        "Base_HP": 2630,
        "Base_Attack": 270,
        "Base_Defense": 270,
        "Description": "undefined"
    },
    920: {
        "UnitID": 920,
        "Name": "猎手弓箭手",
        "UnitClass": "Far",
        "Cost_Gold": 100,
        "Cost_Metal": 60,
        "TrainTime": 0,
        "Base_HP": 120,
        "Base_Attack": 35,
        "Base_Defense": 12,
        "Description": "Ranged physical archer. Focuses backline targets."
    },
    921: {
        "UnitID": 921,
        "Name": "猎手弓箭手",
        "UnitClass": "Far",
        "Cost_Gold": 200,
        "Cost_Metal": 120,
        "TrainTime": 0,
        "Base_HP": 888,
        "Base_Attack": 203,
        "Base_Defense": 60,
        "Description": "Rapid-fire ranged archer guard. High attack speed."
    },
    922: {
        "UnitID": 922,
        "Name": "神射手弓箭手",
        "UnitClass": "Far",
        "Cost_Gold": 300,
        "Cost_Metal": 200,
        "TrainTime": 0,
        "Base_HP": 1688,
        "Base_Attack": 378,
        "Base_Defense": 110,
        "Description": "undefined"
    },
    930: {
        "UnitID": 930,
        "Name": "秘术法师",
        "UnitClass": "Magic",
        "Cost_Gold": 150,
        "Cost_Metal": 40,
        "TrainTime": 0,
        "Base_HP": 130,
        "Base_Attack": 15,
        "Base_Defense": 15,
        "Description": "Support priest guard. Aids allies with recovery."
    },
    931: {
        "UnitID": 931,
        "Name": "随军牧师",
        "UnitClass": "Magic",
        "Cost_Gold": 500,
        "Cost_Metal": 50,
        "TrainTime": 0,
        "Base_HP": 970,
        "Base_Attack": 87,
        "Base_Defense": 87,
        "Description": "Ranged arcane mage guard. Deals magic damage."
    },
    932: {
        "UnitID": 932,
        "Name": "秘术法师",
        "UnitClass": "Magic",
        "Cost_Gold": 800,
        "Cost_Metal": 100,
        "TrainTime": 0,
        "Base_HP": 1845,
        "Base_Attack": 162,
        "Base_Defense": 162,
        "Description": "undefined"
    }
};
