/** 自动生成 TS 配置 */

export interface IItemExpCfg {
    readonly item_id: number;
    readonly item_name: string;
    readonly icon_spr: string;
    readonly add_exp: number;
    readonly desc: string;
}

export const ItemExpCfgData: Record<string | number, IItemExpCfg> = {
    2001: {
        "item_id": 2001,
        "item_name": "Minor EXP Tome",
        "icon_spr": "2001",
        "add_exp": 100,
        "desc": "Grants 100 EXP."
    },
    2002: {
        "item_id": 2002,
        "item_name": "Greater EXP Tome",
        "icon_spr": "2002",
        "add_exp": 500,
        "desc": "Grants 500 EXP."
    },
    2003: {
        "item_id": 2003,
        "item_name": "EXP Scroll",
        "icon_spr": "2003",
        "add_exp": 2500,
        "desc": "Grants 2,500 EXP."
    },
    2004: {
        "item_id": 2004,
        "item_name": "EXP Potion",
        "icon_spr": "2004",
        "add_exp": 12500,
        "desc": "Grants 12,500 EXP."
    },
    2005: {
        "item_id": 2005,
        "item_name": "Supreme EXP Elixir",
        "icon_spr": "2005",
        "add_exp": 62500,
        "desc": "Grants 62,500 EXP."
    }
};
