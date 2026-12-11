import type { Dispatch, StateUpdater } from "#adapter/types";

export type * from "#adapter/types";

export type StateMutator<T> = Dispatch<StateUpdater<T>>;
