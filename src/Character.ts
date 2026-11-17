import { Weapon } from "./Weapon";

export abstract class Character{
    public readonly name : string;
    public readonly maxHealth: number;
    public readonly baseAttack: number;
    public readonly baseDefense: number;

    private _health: number;
    private _weapon: Weapon | null = null;

    public constructor(name: string, health: number, baseAttack: number, baseDefense: number) {
        this.name = name;
        this.baseAttack = baseAttack;
        this.baseDefense = baseDefense;
        

        if (health < 0){
            throw new Error(`The health of ${this.name} must be strictly positive.`);
        }
        this.maxHealth = health;
        this._health = health;
    }

    public get health(): number {
        return this._health;
    }

    public set health(value: number) {
        this._health = Math.max(0, Math.min(this.maxHealth, value));
    }

    public abstract getAttack()

    public abstract canEquip(weapon: Weapon);

    protected getWeaponAttackBonus(): number {
        if(this._weapon === null){
            return 0;
        }
        else {
            return this._weapon?.attackBonus;
        }
    }
    
    public isAlive(): boolean {
        return this.health > 0;
    }

    public describe(): string {
        return `${this.name} - health ${this.health}/${this.maxHealth} - attack ${this.baseAttack} - defense ${this.baseDefense} - weapon: ${this._weapon ? this._weapon : 'none'}`;
    }

    public equip(weapon: Weapon) {
        if(this.canEquip(weapon)){
            this._weapon = weapon;
        }
        throw new Error(`${this.name} cannot equip ${weapon.name}.`)
    }

    public takeDamage(amount: number): void {
        this.health =- amount;
    }

    public heal(amount: number): void {
        this.health =+ amount;
    }

    protected computeDamage(target: Character): number {
        return Number(target.takeDamage(this.baseAttack - target.baseDefense));
    }

    public attack(target: Character): number {
        if(!this.health){
            throw new Error(`${this.name} is KO and cannot attack.`)
        }
        if(!target.health){
            throw new Error(`${target.name} is already KO.`)
        }
        if( target.name === this.name) {
            throw new Error(`${target.name} cannot attack themselves.`)
        }
        this.computeDamage(target);

        console.log(`${this.name} hits ${target.name} for ${this.baseAttack} damage (${target.name}: ${target.health}/${target.maxHealth}).`)

        if(!target.health){
            throw new Error(`${target.name} is KO.`)
        }
    }



}