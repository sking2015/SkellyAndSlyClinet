/** 自动生成 TS 配置 */

export interface IDropConfig {
    readonly ID: number;
    readonly DropContent: string;
    readonly Coin: number;
    readonly Food: number;
    readonly Soul: number;
    readonly Visual: string;
    readonly Remark: string;
}

export const DropConfigData: Record<string | number, IDropConfig> = {
    1: {
        "ID": 1,
        "DropContent": "1001:1,2001:1",
        "Coin": 100,
        "Food": 200,
        "Soul": 1,
        "Visual": "undefined",
        "Remark": "测试掉落"
    },
    2: {
        "ID": 2,
        "DropContent": "1001:2,2002:1",
        "Coin": 100,
        "Food": 200,
        "Soul": 2,
        "Visual": "undefined",
        "Remark": "测试掉落"
    },
    3: {
        "ID": 3,
        "DropContent": "1001:3,2003:1",
        "Coin": 100,
        "Food": 200,
        "Soul": 2,
        "Visual": "undefined",
        "Remark": "测试掉落"
    },
    4: {
        "ID": 4,
        "DropContent": "1001:5,2004:1",
        "Coin": 100,
        "Food": 200,
        "Soul": 1,
        "Visual": "undefined",
        "Remark": "测试掉落"
    },
    5: {
        "ID": 5,
        "DropContent": "1002:1,2005:1",
        "Coin": 100,
        "Food": 200,
        "Soul": 1,
        "Visual": "undefined",
        "Remark": "测试掉落"
    },
    6: {
        "ID": 6,
        "DropContent": "1002:2,2001:1",
        "Coin": 100,
        "Food": 200,
        "Soul": 2,
        "Visual": "undefined",
        "Remark": "测试掉落"
    },
    7: {
        "ID": 7,
        "DropContent": "1002:3",
        "Coin": 100,
        "Food": 200,
        "Soul": 2,
        "Visual": "undefined",
        "Remark": "测试掉落"
    },
    8: {
        "ID": 8,
        "DropContent": "1002:5",
        "Coin": 100,
        "Food": 200,
        "Soul": 1,
        "Visual": "undefined",
        "Remark": "测试掉落"
    },
    9: {
        "ID": 9,
        "DropContent": "1003:1",
        "Coin": 100,
        "Food": 200,
        "Soul": 2,
        "Visual": "undefined",
        "Remark": "测试掉落"
    },
    10: {
        "ID": 10,
        "DropContent": "1003:2",
        "Coin": 100,
        "Food": 200,
        "Soul": 2,
        "Visual": "undefined",
        "Remark": "测试掉落"
    },
    11: {
        "ID": 11,
        "DropContent": "1003:3",
        "Coin": 100,
        "Food": 200,
        "Soul": 2,
        "Visual": "undefined",
        "Remark": "测试掉落"
    },
    12: {
        "ID": 12,
        "DropContent": "1003:5",
        "Coin": 100,
        "Food": 200,
        "Soul": 2,
        "Visual": "undefined",
        "Remark": "测试掉落"
    },
    13: {
        "ID": 13,
        "DropContent": "1901:1",
        "Coin": 100,
        "Food": 200,
        "Soul": 1,
        "Visual": "undefined",
        "Remark": "测试掉落"
    },
    14: {
        "ID": 14,
        "DropContent": "1901:2,1001:2,1002:1",
        "Coin": 500,
        "Food": 500,
        "Soul": 10,
        "Visual": "undefined",
        "Remark": "测试掉落"
    },
    15: {
        "ID": 15,
        "DropContent": "1901:3,1001:5,1002:5",
        "Coin": 500,
        "Food": 500,
        "Soul": 10,
        "Visual": "undefined",
        "Remark": "测试掉落"
    }
};
