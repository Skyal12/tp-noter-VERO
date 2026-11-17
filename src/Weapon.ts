import type { WeaponKind } from "./types/WeaponType"

export class Weapon {
    public readonly name: string;
    public readonly kind : WeaponKind;
    public readonly attackBonus: Number;

    public constructor (name: string, kind: WeaponKind, attackBonus: number) {
        this.name = name;
        this.kind = kind;

        if (attackBonus < 0){
            throw new Error(`The attack bonus of ${this.name} cannot be negative.`);
        }

        this.attackBonus = attackBonus;
    }

    public describe(): string {
        return `${this.name} (${this.kind}, +${this.attackBonus} attack)`;
    }
}
