import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Reading {
    birthPath: bigint;
    name: Name;
}
export interface Name {
    first: string;
    last: string;
    middle?: string;
}
export interface backendInterface {
    addReading(name: Name, day: bigint, month: bigint, year: bigint): Promise<void>;
    getAllReadings(): Promise<Array<Reading>>;
    getInterpretation(number: bigint): Promise<string>;
    getNameSum(name: Name): Promise<bigint>;
    getReading(name: Name): Promise<Reading>;
    reduceSumQuery(number: bigint): Promise<bigint>;
    sumDigitsQuery(number: bigint): Promise<bigint>;
}
