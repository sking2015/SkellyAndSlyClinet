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
    901: {
        "UnitID": 901,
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
    902: {
        "UnitID": 902,
        "Name": "长矛中距卫兵",
        "UnitClass": "Melee",
        "Cost_Gold": 80,
        "Cost_Metal": 120,
        "TrainTime": 0,
        "Base_HP": 150,
        "Base_Attack": 30,
        "Base_Defense": 18,
        "Description": "Mid-range spear guard. Thrusts across the line."
    },
    903: {
        "UnitID": 903,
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
    904: {
        "UnitID": 904,
        "Name": "随军牧师",
        "UnitClass": "Magic",
        "Cost_Gold": 150,
        "Cost_Metal": 40,
        "TrainTime": 0,
        "Base_HP": 130,
        "Base_Attack": 15,
        "Base_Defense": 15,
        "Description": "Support priest guard. Aids allies with recovery."
    },
    905: {
        "UnitID": 905,
        "Name": "秘术法师",
        "UnitClass": "Magic",
        "Cost_Gold": 200,
        "Cost_Metal": 30,
        "TrainTime": 0,
        "Base_HP": 115,
        "Base_Attack": 12,
        "Base_Defense": 10,
        "Description": "Ranged arcane mage guard. Deals magic damage."
    },
    906: {
        "UnitID": 906,
        "Name": "神射手弓箭手",
        "UnitClass": "Far",
        "Cost_Gold": 120,
        "Cost_Metal": 80,
        "TrainTime": 0,
        "Base_HP": 125,
        "Base_Attack": 40,
        "Base_Defense": 14,
        "Description": "Rapid-fire ranged archer guard. High attack speed."
    }
};
