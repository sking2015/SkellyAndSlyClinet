// Defaults for the existing three barracks troop tiers while the XLSX uses the new 901–906 unit IDs.
export const SkullTroopConfig = {
    Troop_Produce: {
        910: {"UnitID": 910, "Name": "Soldier", "UnitClass": "Melee", "Cost_Gold": 50, "Cost_Metal": 150, "TrainTime": 0, "Base_HP": 450, "Base_Attack": 30, "Base_Defense": 60},
        911: {"UnitID": 911, "Name": "Soldier", "UnitClass": "Melee", "Cost_Gold": 100, "Cost_Metal": 300, "TrainTime": 0, "Base_HP": 1000, "Base_Attack": 60, "Base_Defense": 120},
        912: {"UnitID": 912, "Name": "Soldier", "UnitClass": "Melee", "Cost_Gold": 200, "Cost_Metal": 500, "TrainTime": 0, "Base_HP": 2000, "Base_Attack": 100, "Base_Defense": 200},
        920: {"UnitID": 920, "Name": "Archer", "UnitClass": "Far", "Cost_Gold": 100, "Cost_Metal": 60, "TrainTime": 0, "Base_HP": 200, "Base_Attack": 55, "Base_Defense": 20},
        921: {"UnitID": 921, "Name": "Archer", "UnitClass": "Far", "Cost_Gold": 200, "Cost_Metal": 120, "TrainTime": 0, "Base_HP": 400, "Base_Attack": 100, "Base_Defense": 40},
        922: {"UnitID": 922, "Name": "Archer", "UnitClass": "Far", "Cost_Gold": 300, "Cost_Metal": 200, "TrainTime": 0, "Base_HP": 600, "Base_Attack": 200, "Base_Defense": 60},
        930: {"UnitID": 930, "Name": "Mage", "UnitClass": "Magic", "Cost_Gold": 250, "Cost_Metal": 20, "TrainTime": 0, "Base_HP": 150, "Base_Attack": 95, "Base_Defense": 10},
        931: {"UnitID": 931, "Name": "Mage", "UnitClass": "Magic", "Cost_Gold": 500, "Cost_Metal": 50, "TrainTime": 0, "Base_HP": 300, "Base_Attack": 200, "Base_Defense": 20},
        932: {"UnitID": 932, "Name": "Mage", "UnitClass": "Magic", "Cost_Gold": 800, "Cost_Metal": 100, "TrainTime": 0, "Base_HP": 500, "Base_Attack": 400, "Base_Defense": 30},
    },
    Troop_Upgrades: {
        910: {"BaseUnitID": 910, "Level": 1, "Cost_Gold": 0, "Cost_Gem": 0, "HP": 450, "Attack": 30, "Defense": 60, "SpriteName": "skullSoldier"},
        911: {"BaseUnitID": 911, "Level": 2, "Cost_Gold": 10000, "Cost_Gem": 1000, "HP": 600, "Attack": 40, "Defense": 80, "SpriteName": "skullSoldier2"},
        912: {"BaseUnitID": 912, "Level": 3, "Cost_Gold": 25000, "Cost_Gem": 3000, "HP": 800, "Attack": 55, "Defense": 110, "SpriteName": "skullSoldier3"},
        920: {"BaseUnitID": 920, "Level": 1, "Cost_Gold": 0, "Cost_Gem": 0, "HP": 200, "Attack": 55, "Defense": 20, "SpriteName": "skullArcher"},
        921: {"BaseUnitID": 921, "Level": 2, "Cost_Gold": 12000, "Cost_Gem": 1500, "HP": 280, "Attack": 80, "Defense": 30, "SpriteName": "skullArcher2"},
        922: {"BaseUnitID": 922, "Level": 3, "Cost_Gold": 30000, "Cost_Gem": 4000, "HP": 400, "Attack": 115, "Defense": 45, "SpriteName": "skullArcher3"},
        930: {"BaseUnitID": 930, "Level": 1, "Cost_Gold": 0, "Cost_Gem": 0, "HP": 150, "Attack": 95, "Defense": 10, "SpriteName": "skullMage"},
        931: {"BaseUnitID": 931, "Level": 2, "Cost_Gold": 20000, "Cost_Gem": 2500, "HP": 220, "Attack": 140, "Defense": 15, "SpriteName": "skullMage2"},
        932: {"BaseUnitID": 932, "Level": 3, "Cost_Gold": 50000, "Cost_Gem": 6000, "HP": 320, "Attack": 210, "Defense": 25, "SpriteName": "skullMage3"},
    },
};
