import * as THREE from "three";

export type RibbonFamily = "forest" | "terracotta" | "sage";

export interface TriqonRibbonSpec {
  id: string;
  label: string;
  family: RibbonFamily;
  depth: number;
  restZ: number;
  explodeVec: [number, number, number];
  flowPhase: number;
  centroid: [number, number];
  points: [number, number][];
}

/**
 * Exact sculptural vector ribbons derived directly from the official TRIQON AI emblem.
 * Preserves the original 7-part Q-triad silhouette, proportions, and central negative-space triangle
 * in centered world units (approx. [-1.62, 1.62], Y-up).
 */
export const TRIQON_LOGO_RIBBONS: TriqonRibbonSpec[] = [
  {
    "id": "terracotta-crest",
    "label": "Innovation Crest",
    "family": "terracotta",
    "depth": 0.21,
    "restZ": 0.055,
    "explodeVec": [
      0.12,
      0.28,
      0.52
    ],
    "flowPhase": 0,
    "centroid": [
      0.234,
      1.027
    ],
    "points": [
      [
        -0.306,
        1.52
      ],
      [
        -0.456,
        1.48
      ],
      [
        -0.679,
        1.385
      ],
      [
        -0.87,
        1.257
      ],
      [
        -0.984,
        1.159
      ],
      [
        -1.023,
        1.109
      ],
      [
        -0.978,
        1.123
      ],
      [
        -0.861,
        1.195
      ],
      [
        -0.737,
        1.253
      ],
      [
        -0.617,
        1.292
      ],
      [
        -0.443,
        1.324
      ],
      [
        -0.24,
        1.315
      ],
      [
        -0.119,
        1.285
      ],
      [
        -0.007,
        1.237
      ],
      [
        0.146,
        1.132
      ],
      [
        0.286,
        0.977
      ],
      [
        0.414,
        0.755
      ],
      [
        0.546,
        0.447
      ],
      [
        0.674,
        0.227
      ],
      [
        0.844,
        0.04
      ],
      [
        0.89,
        0.003
      ],
      [
        0.911,
        0.039
      ],
      [
        0.841,
        0.204
      ],
      [
        0.771,
        0.415
      ],
      [
        0.676,
        0.919
      ],
      [
        0.618,
        1.066
      ],
      [
        0.544,
        1.189
      ],
      [
        0.43,
        1.318
      ],
      [
        0.297,
        1.412
      ],
      [
        0.196,
        1.463
      ],
      [
        -0.005,
        1.52
      ],
      [
        -0.228,
        1.526
      ]
    ]
  },
  {
    "id": "sage-sweep",
    "label": "Impact Arc",
    "family": "sage",
    "depth": 0.22,
    "restZ": -0.02,
    "explodeVec": [
      0.3,
      0.08,
      -0.34
    ],
    "flowPhase": 0.9,
    "centroid": [
      1.117,
      0.263
    ],
    "points": [
      [
        0.498,
        1.371
      ],
      [
        0.627,
        1.234
      ],
      [
        0.687,
        1.149
      ],
      [
        0.755,
        1.013
      ],
      [
        0.798,
        0.889
      ],
      [
        0.885,
        0.43
      ],
      [
        1.002,
        0.054
      ],
      [
        1.028,
        -0.11
      ],
      [
        1.027,
        -0.245
      ],
      [
        0.982,
        -0.443
      ],
      [
        0.911,
        -0.585
      ],
      [
        0.812,
        -0.717
      ],
      [
        0.973,
        -0.886
      ],
      [
        1.151,
        -0.772
      ],
      [
        1.288,
        -0.635
      ],
      [
        1.412,
        -0.448
      ],
      [
        1.473,
        -0.312
      ],
      [
        1.509,
        -0.193
      ],
      [
        1.528,
        0.117
      ],
      [
        1.512,
        0.253
      ],
      [
        1.473,
        0.418
      ],
      [
        1.387,
        0.644
      ],
      [
        1.298,
        0.805
      ],
      [
        1.143,
        1.014
      ],
      [
        1.019,
        1.14
      ],
      [
        0.896,
        1.238
      ],
      [
        0.699,
        1.359
      ],
      [
        0.486,
        1.45
      ],
      [
        0.329,
        1.487
      ]
    ]
  },
  {
    "id": "forest-arch",
    "label": "Intelligence Arch",
    "family": "forest",
    "depth": 0.25,
    "restZ": 0.015,
    "explodeVec": [
      -0.18,
      0.16,
      0.12
    ],
    "flowPhase": 1.8,
    "centroid": [
      -0.564,
      0.607
    ],
    "points": [
      [
        -0.646,
        1.185
      ],
      [
        -0.795,
        1.129
      ],
      [
        -0.919,
        1.063
      ],
      [
        -1.022,
        0.992
      ],
      [
        -1.113,
        0.916
      ],
      [
        -1.234,
        0.787
      ],
      [
        -1.344,
        0.631
      ],
      [
        -1.412,
        0.494
      ],
      [
        -1.48,
        0.289
      ],
      [
        -1.505,
        0.169
      ],
      [
        -1.521,
        0.004
      ],
      [
        -1.513,
        -0.163
      ],
      [
        -1.49,
        -0.313
      ],
      [
        -1.429,
        -0.526
      ],
      [
        -1.352,
        -0.699
      ],
      [
        -1.307,
        -0.771
      ],
      [
        -1.369,
        -0.466
      ],
      [
        -1.369,
        -0.293
      ],
      [
        -1.329,
        -0.075
      ],
      [
        -1.276,
        0.077
      ],
      [
        -1.208,
        0.214
      ],
      [
        -1.068,
        0.415
      ],
      [
        -0.893,
        0.59
      ],
      [
        -0.702,
        0.725
      ],
      [
        -0.509,
        0.805
      ],
      [
        -0.331,
        0.83
      ],
      [
        -0.198,
        0.803
      ],
      [
        -0.09,
        0.752
      ],
      [
        -0.006,
        0.685
      ],
      [
        0.058,
        0.612
      ],
      [
        0.344,
        0.207
      ],
      [
        0.491,
        0.051
      ],
      [
        0.599,
        -0.031
      ],
      [
        0.725,
        -0.102
      ],
      [
        0.857,
        -0.153
      ],
      [
        0.899,
        -0.162
      ],
      [
        0.906,
        -0.126
      ],
      [
        0.799,
        -0.051
      ],
      [
        0.685,
        0.055
      ],
      [
        0.583,
        0.181
      ],
      [
        0.477,
        0.355
      ],
      [
        0.277,
        0.793
      ],
      [
        0.165,
        0.961
      ],
      [
        0.074,
        1.053
      ],
      [
        -0.042,
        1.134
      ],
      [
        -0.158,
        1.185
      ],
      [
        -0.308,
        1.217
      ],
      [
        -0.494,
        1.215
      ]
    ]
  },
  {
    "id": "terracotta-flame",
    "label": "Innovation Core Blade",
    "family": "terracotta",
    "depth": 0.23,
    "restZ": 0.075,
    "explodeVec": [
      -0.26,
      -0.04,
      0.62
    ],
    "flowPhase": 2.7,
    "centroid": [
      -0.841,
      -0.122
    ],
    "points": [
      [
        -0.537,
        0.681
      ],
      [
        -0.744,
        0.562
      ],
      [
        -0.814,
        0.51
      ],
      [
        -0.992,
        0.332
      ],
      [
        -1.136,
        0.119
      ],
      [
        -1.177,
        0.031
      ],
      [
        -1.247,
        -0.172
      ],
      [
        -1.271,
        -0.353
      ],
      [
        -1.27,
        -0.512
      ],
      [
        -1.23,
        -0.714
      ],
      [
        -1.154,
        -0.911
      ],
      [
        -1.086,
        -1.018
      ],
      [
        -0.984,
        -1.144
      ],
      [
        -0.84,
        -1.272
      ],
      [
        -0.653,
        -1.389
      ],
      [
        -0.527,
        -1.443
      ],
      [
        -0.639,
        -1.345
      ],
      [
        -0.734,
        -1.242
      ],
      [
        -0.826,
        -1.091
      ],
      [
        -0.89,
        -0.89
      ],
      [
        -0.906,
        -0.792
      ],
      [
        -0.907,
        -0.626
      ],
      [
        -0.875,
        -0.453
      ],
      [
        -0.843,
        -0.356
      ],
      [
        -0.734,
        -0.146
      ],
      [
        -0.647,
        -0.029
      ],
      [
        -0.399,
        0.239
      ],
      [
        -0.28,
        0.409
      ],
      [
        -0.21,
        0.559
      ],
      [
        -0.186,
        0.634
      ],
      [
        -0.197,
        0.684
      ],
      [
        -0.285,
        0.709
      ],
      [
        -0.433,
        0.707
      ]
    ]
  },
  {
    "id": "forest-shadow",
    "label": "Intelligence Anchor",
    "family": "forest",
    "depth": 0.18,
    "restZ": -0.085,
    "explodeVec": [
      0.28,
      -0.22,
      -0.58
    ],
    "flowPhase": 3.6,
    "centroid": [
      1.236,
      -0.747
    ],
    "points": [
      [
        1.455,
        -0.355
      ],
      [
        1.341,
        -0.567
      ],
      [
        1.193,
        -0.738
      ],
      [
        0.982,
        -0.882
      ],
      [
        1.107,
        -1.039
      ],
      [
        1.163,
        -0.996
      ],
      [
        1.25,
        -0.885
      ],
      [
        1.377,
        -0.672
      ],
      [
        1.48,
        -0.388
      ],
      [
        1.512,
        -0.23
      ],
      [
        1.509,
        -0.193
      ]
    ]
  },
  {
    "id": "forest-cradle",
    "label": "Intelligence Foundation",
    "family": "forest",
    "depth": 0.2,
    "restZ": -0.045,
    "explodeVec": [
      -0.16,
      -0.28,
      -0.28
    ],
    "flowPhase": 4.5,
    "centroid": [
      -0.448,
      -1.197
    ],
    "points": [
      [
        -0.873,
        -0.454
      ],
      [
        -0.906,
        -0.649
      ],
      [
        -0.906,
        -0.754
      ],
      [
        -0.883,
        -0.913
      ],
      [
        -0.858,
        -1.002
      ],
      [
        -0.79,
        -1.154
      ],
      [
        -0.726,
        -1.25
      ],
      [
        -0.612,
        -1.363
      ],
      [
        -0.512,
        -1.43
      ],
      [
        -0.418,
        -1.473
      ],
      [
        -0.132,
        -1.528
      ],
      [
        0.01,
        -1.535
      ],
      [
        0.208,
        -1.521
      ],
      [
        0.427,
        -1.475
      ],
      [
        0.505,
        -1.443
      ],
      [
        0.202,
        -1.43
      ],
      [
        -0.046,
        -1.374
      ],
      [
        -0.188,
        -1.319
      ],
      [
        -0.307,
        -1.256
      ],
      [
        -0.498,
        -1.121
      ],
      [
        -0.665,
        -0.946
      ],
      [
        -0.79,
        -0.744
      ],
      [
        -0.838,
        -0.557
      ],
      [
        -0.838,
        -0.437
      ],
      [
        -0.821,
        -0.322
      ]
    ]
  },
  {
    "id": "sage-tail",
    "label": "Impact Q-Tail",
    "family": "sage",
    "depth": 0.24,
    "restZ": 0.04,
    "explodeVec": [
      0.16,
      -0.26,
      0.36
    ],
    "flowPhase": 5.4,
    "centroid": [
      0.353,
      -0.996
    ],
    "points": [
      [
        -0.251,
        -0.492
      ],
      [
        -0.406,
        -0.55
      ],
      [
        -0.552,
        -0.64
      ],
      [
        -0.667,
        -0.757
      ],
      [
        -0.398,
        -0.71
      ],
      [
        -0.194,
        -0.71
      ],
      [
        0.008,
        -0.743
      ],
      [
        0.213,
        -0.811
      ],
      [
        0.36,
        -0.884
      ],
      [
        0.491,
        -0.974
      ],
      [
        0.644,
        -1.114
      ],
      [
        0.512,
        -1.028
      ],
      [
        0.325,
        -0.935
      ],
      [
        0.198,
        -0.887
      ],
      [
        -0.005,
        -0.84
      ],
      [
        -0.171,
        -0.823
      ],
      [
        -0.337,
        -0.831
      ],
      [
        -0.473,
        -0.855
      ],
      [
        -0.568,
        -0.888
      ],
      [
        -0.544,
        -0.931
      ],
      [
        -0.457,
        -1.019
      ],
      [
        -0.239,
        -1.172
      ],
      [
        -0.062,
        -1.253
      ],
      [
        0.081,
        -1.292
      ],
      [
        0.255,
        -1.316
      ],
      [
        0.496,
        -1.325
      ],
      [
        0.623,
        -1.35
      ],
      [
        0.75,
        -1.398
      ],
      [
        0.932,
        -1.488
      ],
      [
        1.075,
        -1.527
      ],
      [
        1.21,
        -1.536
      ],
      [
        1.345,
        -1.512
      ],
      [
        1.476,
        -1.453
      ],
      [
        1.522,
        -1.417
      ],
      [
        1.312,
        -1.336
      ],
      [
        1.148,
        -1.227
      ],
      [
        1.049,
        -1.136
      ],
      [
        0.692,
        -0.757
      ],
      [
        0.436,
        -0.581
      ],
      [
        0.299,
        -0.521
      ],
      [
        0.131,
        -0.476
      ],
      [
        0.057,
        -0.467
      ],
      [
        -0.137,
        -0.47
      ]
    ]
  }
];

/**
 * Builds a smooth beveled ExtrudeGeometry for a single TRIQON logo ribbon,
 * centered locally around its own extrusion depth while keeping world X/Y alignment exact.
 */
export function createLogoRibbonGeometry(
  spec: TriqonRibbonSpec,
  highQuality: boolean
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const pts = spec.points;
  shape.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i += 1) {
    shape.lineTo(pts[i][0], pts[i][1]);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: spec.depth,
    bevelEnabled: true,
    bevelThickness: highQuality ? 0.026 : 0.018,
    bevelSize: highQuality ? 0.019 : 0.014,
    bevelSegments: highQuality ? 4 : 2,
    curveSegments: highQuality ? 10 : 6,
  });

  // Center extrusion along Z around 0 so front/back bevels remain symmetric
  geo.translate(0, 0, -spec.depth * 0.5);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Creates a refined negative-space inner triad frame echoing the curved triangular void
 * at the heart of the TRIQON AI emblem.
 */
export function createInnerTriadGeometry(): THREE.ExtrudeGeometry {
  const outer = new THREE.Shape();
  const vertices: [number, number][] = [
    [-0.08, 0.52],
    [-0.56, -0.34],
    [0.54, -0.24],
  ];

  const blend = 0.24;
  for (let i = 0; i < 3; i += 1) {
    const prev = vertices[(i + 2) % 3];
    const curr = vertices[i];
    const next = vertices[(i + 1) % 3];
    const sx = curr[0] + (prev[0] - curr[0]) * blend;
    const sy = curr[1] + (prev[1] - curr[1]) * blend;
    const ex = curr[0] + (next[0] - curr[0]) * blend;
    const ey = curr[1] + (next[1] - curr[1]) * blend;
    if (i === 0) outer.moveTo(sx, sy);
    else outer.lineTo(sx, sy);
    outer.quadraticCurveTo(curr[0], curr[1], ex, ey);
  }
  outer.closePath();

  // Hollow interior so the triad reads as a delicate architectural aperture
  const cx = (vertices[0][0] + vertices[1][0] + vertices[2][0]) / 3;
  const cy = (vertices[0][1] + vertices[1][1] + vertices[2][1]) / 3;
  const hole = new THREE.Path();
  const inset = 0.72;
  const innerVerts: [number, number][] = vertices.map(([x, y]) => [
    cx + (x - cx) * inset,
    cy + (y - cy) * inset,
  ]);
  for (let i = 0; i < 3; i += 1) {
    const prev = innerVerts[(i + 2) % 3];
    const curr = innerVerts[i];
    const next = innerVerts[(i + 1) % 3];
    const sx = curr[0] + (prev[0] - curr[0]) * blend;
    const sy = curr[1] + (prev[1] - curr[1]) * blend;
    const ex = curr[0] + (next[0] - curr[0]) * blend;
    const ey = curr[1] + (next[1] - curr[1]) * blend;
    if (i === 0) hole.moveTo(sx, sy);
    else hole.lineTo(sx, sy);
    hole.quadraticCurveTo(curr[0], curr[1], ex, ey);
  }
  hole.closePath();
  outer.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(outer, {
    depth: 0.055,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.01,
    bevelSegments: 3,
    curveSegments: 14,
  });
  geo.translate(0, 0, -0.0275);
  geo.computeVertexNormals();
  return geo;
}
