import { Character } from "./Character";

export class Warrior extends Character {
    public static readonly RAGE_MULTIPLIER : number = 1.5;
    public static readonly SPELL_COST: number = 10;

    public readonly maxMana: number;

    private _mana: number;

    public constructor(name: string, health: number, baseAttack: number, baseDefense: number, mana: number){
        super(name, health, baseAttack, baseDefense);
    }

    public isEnraged(): boolean{
        return this.health < this.maxHealth/2;
    }

    public override getAttack() {
        if(this.isEnraged){
            return Math.floor((this.getWeaponAttackBonus + this.baseAttack) * RAGE_MULTIPLIER)
        }
        else {
        return (this.getWeaponAttackBonus + this.baseAttack)
        }
    }


}