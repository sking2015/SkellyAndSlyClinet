import type { PlayerState } from './Protocol';
import { invasionState } from './InvasionState';
import { eCCharacterID, eRoomType, IPlayer, IPlayerData, IRoom } from './BaseDef';
import { CCharData, CCharactersData } from './CharacatersData';
import { GameConfig } from './GameConfig';
import { eTroopType } from './BaseDef';
import { CItem, CItemManager } from './Item';
import { CFeedData } from './FeedData';

//房间数据
//
export class CRoomData {
    //索引
    index: number = 0;
    //类型
    eType: eRoomType = eRoomType.ertNone;
    //目前只有等级，如果为0表示未解锁
    level: number = 0;

    nStock: number = 0; // 当前房间的库存量

    //监工和守卫，理论上一个房间只能有其一，所以可以合并只用一个。但为了避免岐义，还是分成两个字段，eOSId表示监工ID，eGuardId表示守卫ID 
    //监工ID，eCCharacterID.eciNone表示没有监工
    eOSId: eCCharacterID = eCCharacterID.eciNone;

    // 守卫ID，eCCharacterID.eciNone表示没有守卫
    eGuardId: eCCharacterID = eCCharacterID.eciNone;


    //如果是战斗房，需要三种部队的数量，分别是近战、远程、法术
    nSoldierNum: number = 0;
    nArcherNum: number = 0;
    nMageNum: number = 0;

    // constructor(eType: eRoomType, nLvel: number) {
    //     this.eType = eType;
    //     this.level = nLvel;
    // }

    constructor(room: IRoom) {
        this.index = room.index;
        this.eType = room.room_type;
        this.level = room.level;
        this.nStock = room.storage;
        this.eOSId = room.overseer_id;
        this.eGuardId = room.guard_id;
        this.nSoldierNum = room.soldier_num;
        this.nArcherNum = room.archer_num;
        this.nMageNum = room.mage_num;
    }

    load(data: IRoom) {
        this.nStock = data.storage;
        this.level = data.level;
        this.eOSId = data.overseer_id;
        this.eGuardId = data.guard_id;
        this.nSoldierNum = data.soldier_num;
        this.nArcherNum = data.archer_num;
        this.nMageNum = data.mage_num;
    }
}

//全局数据类，用来保存从服务器下发的数据
export class CGlobalData {
    private mapMonsters: Map<eCCharacterID, CCharData> = new Map();
    private monsterExp = new Map<eCCharacterID, number>();
    private demonKingLevel = 1;
    private listRooms: CRoomData[] = [];

    private nUnlockRoomNum: number = 0; // 已经解锁的房间数量

    nWood: number = 200000000;
    nMetal: number = 200000000;
    nCrystal: number = 20000000;
    nCoin: number = 1000000000;
    nFood: number = 2000000000;
    nSoul: number = 200000;

    //当前各部队容量上限
    nSoldierCapacity: number = 50;
    nArcherCapacity: number = 50;
    nMageCapacity: number = 50;

    nSoldierLeft: number = 10;
    nArcherLeft: number = 10;
    nMageLeft: number = 10;

    nSoldierLevel: number = 1;
    nArcherLevel: number = 1;
    nMageLevel: number = 1;


    private demonKingCharId: eCCharacterID = eCCharacterID.eciSkellyBase;

    get nCurDemonKingCharId(): eCCharacterID {
        return this.demonKingCharId;
    }

    set nCurDemonKingCharId(id: eCCharacterID) {
        const previous = this.demonKingCharId;
        this.demonKingCharId = id;
        this.dataFeed.model_id = id;
        if (previous === id) return;
        // 已部署的魔王随形态变化，避免房间仍引用旧形态。
        this.listRooms.forEach(room => {
            if (room.eGuardId === previous) room.eGuardId = id;
            if (room.eOSId === previous) room.eOSId = id;
        });
    }

    mutateDemonKing() {
        const changes = this.dataFeed.mutate();
        if (changes) this.nCurDemonKingCharId = this.dataFeed.model_id;
        return changes;
    }

    nCurStageId: number = 1; //当前关卡ID

    //喂养数据
    dataFeed: CFeedData = new CFeedData();

    mgrItem: CItemManager = new CItemManager();


    constructor() {
        console.log("全局数据类开始构造");
        this.initMonstersData();
        this.initSimRoomsData();
        this.initSimItems();
    }

    private static _instance: CGlobalData = null;


    public static get instance(): CGlobalData {
        if (!CGlobalData._instance) {
            CGlobalData._instance = new CGlobalData();
        }
        return CGlobalData._instance;
    }

    doCostCoin() {

    }


    //监工目前只有有限种类,所以eotWizard后面的lv都设为0
    initMonstersData() {
        for (let eID = eCCharacterID.eciEyetyarnt; eID != eCCharacterID.eciDemonMax; ++eID) {
            const char: CCharData = CCharactersData.instance.GetCharData(eID, 0);
            this.mapMonsters.set(eID, char);
        }
    }

    //遍历所有魔物数据
    foreachMonsters(callback: Function, includeDemonKing: boolean = false) {
        if (includeDemonKing) {
            callback(CCharactersData.instance.GetCharData(this.nCurDemonKingCharId,
                this.getMonsterLevel(this.nCurDemonKingCharId)));
        }
        this.mapMonsters.forEach((data, eType) => {
            if (includeDemonKing && eType === this.nCurDemonKingCharId) return;
            callback(data);
        })
    }

    //取得魔物等级
    getMonsterLevel(eID: eCCharacterID): number {
        if (eID === this.nCurDemonKingCharId) {
            return this.demonKingLevel;
        }
        const monData: CCharData = this.mapMonsters.get(eID);
        if (monData) {
            return monData.Level;
        }

        return 0;
    }

    //设置魔物等级
    setMonsterLevel(eID: eCCharacterID, level: number) {
        if (eID === this.nCurDemonKingCharId) {
            this.demonKingLevel = Math.max(1, level);
            this.dataFeed.syncAttributes(this.demonKingLevel);
            return;
        }
        const monData: CCharData = this.mapMonsters.get(eID);
        if (monData) {
            monData.Level = level;
            monData.calculateData();
        }
    }

    getMonsterExp(id: eCCharacterID): number {
        const key = id === this.nCurDemonKingCharId ? eCCharacterID.eciSkellyBase : id;
        return this.monsterExp.get(key) || 0;
    }

    setMonsterExp(id: eCCharacterID, exp: number) {
        const key = id === this.nCurDemonKingCharId ? eCCharacterID.eciSkellyBase : id;
        this.monsterExp.set(key, exp);
    }

    loadSimRoomsData(index: number, roomType: eRoomType, level: number = 0, overseerId: eCCharacterID = eCCharacterID.eciNone, guardId: eCCharacterID = eCCharacterID.eciNone, storage: number = 0) {
        this.listRooms[index] = new CRoomData({
            index: index,
            room_type: roomType,
            level: level,
            overseer_id: overseerId,
            guard_id: guardId,
            storage: storage,
            soldier_num: 0,
            archer_num: 0,
            mage_num: 0
        });

        if (level > 0) {
            this.nUnlockRoomNum++;
        }
    }

    initSimRoomsData() {
        //模拟数据，免得每次开服务器  
        this.loadSimRoomsData(0, eRoomType.ertCastleOutSide, 1);
        this.loadSimRoomsData(1, eRoomType.ertDoor);
        this.loadSimRoomsData(2, eRoomType.ertBarrack);
        this.loadSimRoomsData(3, eRoomType.ertAlchemy);
        this.loadSimRoomsData(4, eRoomType.ertFeedRoom);
        this.loadSimRoomsData(5, eRoomType.ertLumberMill);
        this.loadSimRoomsData(6, eRoomType.ertMetalWorkshop);
        this.loadSimRoomsData(7, eRoomType.ertCrystalMine);
    }

    initSimItems() {
        //模拟数据，免得每次开服务器  
        this.mgrItem.createItem(1001, 30);
        this.mgrItem.createItem(1002, 30);
        this.mgrItem.createItem(1003, 30);
        this.mgrItem.createItem(1004, 30);
        this.mgrItem.createItem(1901, 30);
        this.mgrItem.createItem(1902, 30);
        for (let id = 2001; id <= 2005; id++) this.mgrItem.createItem(id, 30);
    }

    foreachRooms(callback: Function) {
        console.log("foreachRooms", this.listRooms.length, this.listRooms);
        for (let i = 0; i < this.listRooms.length; ++i) {
            callback(this.listRooms[i]);
        }
    }

    getUnlockRoomNum() {
        return this.nUnlockRoomNum;
    }

    unlockRoom() {
        this.nUnlockRoomNum++;
    }

    getRoomDataByIndex(idx: number): CRoomData | null {
        if (idx < 0 || idx >= this.listRooms.length) {
            return null;
        }
        return this.listRooms[idx];
    }

    getRoomTypeByIndex(idx: number): eRoomType {
        const roomData = this.getRoomDataByIndex(idx);
        return roomData ? roomData.eType : eRoomType.ertNone;
    }

    setRoomStockByIndex(idx: number, nStock: number) {
        const roomData = this.getRoomDataByIndex(idx);
        if (roomData) {
            roomData.nStock = nStock;
        }
    }

    setRoomLevelByIndex(idx: number, nLevel: number) {
        const roomData = this.getRoomDataByIndex(idx);
        if (roomData) {
            roomData.level = nLevel;
        }
    }

    setRoomOSIdByIndex(idx: number, eot: eCCharacterID) {
        const roomData = this.getRoomDataByIndex(idx);
        if (roomData) {
            roomData.eOSId = eot;
        }
    }

    getRoomOSIdByIndex(idx: number): eCCharacterID {
        const roomData = this.getRoomDataByIndex(idx);
        if (roomData) {
            return roomData.eOSId;
        }

        return eCCharacterID.eciNone;
    }

    setRoomGuardIdByIndex(idx: number, eot: eCCharacterID) {
        const roomData = this.getRoomDataByIndex(idx);
        if (roomData) {
            roomData.eGuardId = eot;
        }
    }

    getRoomGuardIdByIndex(idx: number): eCCharacterID {
        const roomData = this.getRoomDataByIndex(idx);
        if (roomData) {
            return roomData.eGuardId;
        }

        return eCCharacterID.eciNone;
    }

    getRoomStockByIndex(idx: number): number {
        const roomData = this.getRoomDataByIndex(idx);
        if (roomData) {
            return roomData.nStock;
        }

        return 0;
    }

    getRoomSoldierNumByIndex(idx: number): number {
        const roomData = this.getRoomDataByIndex(idx);
        if (roomData) {
            return roomData.nSoldierNum;
        }

        return 0;
    }

    getRoomArcherNumByIndex(idx: number): number {
        const roomData = this.getRoomDataByIndex(idx);
        if (roomData) {
            return roomData.nArcherNum;
        }
        return 0;
    }

    getRoomMageNumByIndex(idx: number): number {
        const roomData = this.getRoomDataByIndex(idx);
        if (roomData) {
            return roomData.nMageNum;
        }
        return 0;
    }

    getTroopTotalNumByIndex(idx: number): number {
        const roomData = this.getRoomDataByIndex(idx);
        if (roomData) {
            return roomData.nSoldierNum + roomData.nArcherNum + roomData.nMageNum;
        }
        return 0;
    }

    genOneTroop(eType: eTroopType) {
        switch (eType) {
            case eTroopType.ettSoldier:
                this.nSoldierLeft++;
                break;
            case eTroopType.ettArcher:
                this.nArcherLeft++;
                break;
            case eTroopType.ettMage:
                this.nMageLeft++;
                break;
        }
    }

    doTroopLvUp(ett: eTroopType) {
        switch (ett) {
            case eTroopType.ettSoldier:
                this.nSoldierLevel++;
                break;
            case eTroopType.ettArcher:
                this.nArcherLevel++;
                break;
            case eTroopType.ettMage:
                this.nMageLevel++;
                break;
        }
    }

    getTroopLevel(eType: eTroopType) {
        let level: number = 0;
        switch (eType) {
            case eTroopType.ettSoldier:
                level = this.nSoldierLevel;
                break;
            case eTroopType.ettArcher:
                level = this.nArcherLevel;
                break;
            case eTroopType.ettMage:
                level = this.nMageLevel;
                break;
        }

        return level;
    }

    getSoldierCapacity(): number {
        return this.nSoldierCapacity;
    }

    getArcherCapacity(): number {
        return this.nArcherCapacity;
    }

    getMageCapacity(): number {
        return this.nMageCapacity;
    }

    getSoldierLeft(): number {
        return this.nSoldierLeft;
    }

    getArcherLeft(): number {
        return this.nArcherLeft;
    }

    getMageLeft(): number {
        return this.nMageLeft;
    }

    getSoldierCanTrainNum(): number {
        return Math.max(0, this.nSoldierCapacity - this.nSoldierLeft
            - this.listRooms.reduce((sum, room) => sum + room.nSoldierNum, 0));
    }

    getArcherCanTrainNum(): number {
        return Math.max(0, this.nArcherCapacity - this.nArcherLeft
            - this.listRooms.reduce((sum, room) => sum + room.nArcherNum, 0));
    }

    getMageCanTrainNum(): number {
        return Math.max(0, this.nMageCapacity - this.nMageLeft
            - this.listRooms.reduce((sum, room) => sum + room.nMageNum, 0));
    }

    DeployTroop(idx: number, troopType: eTroopType, newNum: number) {
        const roomData = this.getRoomDataByIndex(idx);
        if (roomData) {
            let nDiss = 0;
            switch (troopType) {
                case eTroopType.ettSoldier: //近战
                    nDiss = newNum - roomData.nSoldierNum;
                    if (nDiss > 0 && this.nSoldierLeft >= nDiss || nDiss < 0) {
                        roomData.nSoldierNum = newNum;
                        this.nSoldierLeft -= nDiss;
                    }
                    break;
                case eTroopType.ettArcher: //远程
                    nDiss = newNum - roomData.nArcherNum;
                    if (nDiss > 0 && this.nArcherLeft >= nDiss || nDiss < 0) {
                        roomData.nArcherNum = newNum;
                        this.nArcherLeft -= nDiss;
                    }
                    break;
                case eTroopType.ettMage: //法师
                    nDiss = newNum - roomData.nMageNum;
                    if (nDiss > 0 && this.nMageLeft >= nDiss || nDiss < 0) {
                        roomData.nMageNum = newNum;
                        this.nMageLeft -= nDiss;
                    }
                    break;
            }
        }
    }

    //加载数据
    playerLevel = 1;
    loadState(data: PlayerState) {
        this.nCoin = data.resources.coin; this.nWood = data.resources.wood;
        this.nMetal = data.resources.metal; this.nCrystal = data.resources.crystal;
        this.nFood = data.resources.food; this.nSoul = data.resources.soul;
        this.playerLevel = data.player_level;
        this.listRooms = [];
        data.rooms.forEach(room => this.listRooms[room.index] = new CRoomData(room));
        this.nUnlockRoomNum = data.rooms.filter(room => room.level > 0).length;
        const f = data.feed;
        // 联网快照整体覆盖，房间任职和当前形态都以服务器为准。
        this.demonKingCharId = f.model_id;
        this.demonKingLevel = 1;
        this.monsterExp.clear();
        this.mapMonsters.forEach((_, id) => this.setMonsterLevel(id, 0));
        Object.assign(this.dataFeed, {
            model_id: f.model_id,
            mutLevel: f.mutation_level, mutType: f.mutation_type, mutPoints: f.mutation_points,
            nBeastPoint: f.beast_points, nAbyssPoint: f.abyss_points,
            nLegionPoint: f.legion_points, nFleshPoint: f.flesh_points,
        });
        this.dataFeed.syncAttributes(1);
        data.monsters.forEach(monster => {
            this.setMonsterLevel(monster.monster_id, monster.level);
            this.setMonsterExp(monster.monster_id, monster.exp || 0);
        });
        for (const [key, prefix] of [['soldier', 'Soldier'], ['archer', 'Archer'], ['mage', 'Mage']]) {
            const troop = data.troops[key];
            this['n' + prefix + 'Level'] = troop.level;
            this['n' + prefix + 'Capacity'] = troop.capacity;
            this['n' + prefix + 'Left'] = troop.available;
        }
        this.mgrItem.mapItems.forEach(item => item.itemNum = 0);
        data.items.forEach(item => {
            const existing = this.mgrItem.getItem(item.item_id);
            if (existing) existing.itemNum = item.count;
            else this.mgrItem.createItem(item.item_id, item.count);
        });
        this.nCurStageId = data.progress.current_stage_id;
        invasionState.notoriety = Math.max(0, Math.min(100, data.progress.notoriety || 0));
    }

    loadData(data: IPlayerData) {
        if (GameConfig.ONLY_DEBUG_CLINTE) return;

        this.nCoin = data.resources.coin;
        this.nWood = data.resources.wood;
        this.nMetal = data.resources.metal;
        this.nCrystal = data.resources.crystal;
        this.nFood = data.resources.food;
        this.nSoul = data.resources.soul;

        //新加载数据重新计算解锁房间数
        this.nUnlockRoomNum = 0;
        for (let i = 0; i < data.rooms.length; ++i) {
            const rd: IRoom = data.rooms[i];
            console.log("room data", rd);
            if (this.listRooms[i]) {
                this.listRooms[i].load(rd);
            } else {
                this.listRooms[i] = new CRoomData(rd);
            }

            //如果有等级，解锁房间要加1
            if (rd.level > 0) {
                this.nUnlockRoomNum++;
            }

        }

        console.log("当前解锁房间数", this.nUnlockRoomNum);
    }
}
