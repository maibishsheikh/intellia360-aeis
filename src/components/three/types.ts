/** Mutable values shared between the DOM layer and the WebGL scenes. */
export type Progress = { current: number };

/** Normalised pointer position, -1..1 on both axes, 0,0 at rest. */
export type Pointer = { x: number; y: number };
