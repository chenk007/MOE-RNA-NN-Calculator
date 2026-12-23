window.MOE_NN_PARAMETERS = {
  "version": "2026-12-23_12sets_MRDD_PS_S28",
  "source_excel": "Updated 8 MOE-related NN parameter tables supplied 23 December 2026; MRDD added as a full 2′-MOE-RNA/DNA parameter set. PS corrections preserved from 28 October 2026.",
  "created": "2026-12-23",
  "modified_base_map": {
    "H": "2′-MOE-A",
    "J": "2′-MOE-C",
    "K": "2′-MOE-G",
    "L": "2′-MOE-U"
  },
  "dna_tokens": [
    "dA",
    "dC",
    "dG",
    "dT"
  ],
  "note": "The 2′-MOE-specific RRHD, MRDD, ALT (MOE/RNA junction), and MOE/DNA junction nearest-neighbor parameter sets used in this calculator are from the present work. Unmodified RNA/RNA and RNA/DNA parameter sets are reference/background sets. PS backbone corrections are preserved from the 28 October 2026 parameter version.",
  "sets": {
    "RRHD_dilute": {
      "label": "RRHD_dilute",
      "entries": {
        "UU/HH": {
          "dH": -10.7,
          "dS": -31.2,
          "dG": -1.02
        },
        "UG/HJ": {
          "dH": -11.7,
          "dS": -31.7,
          "dG": -1.85
        },
        "UC/HK": {
          "dH": -14.8,
          "dS": -39.5,
          "dG": -2.57
        },
        "UA/HL": {
          "dH": -11.5,
          "dS": -31.8,
          "dG": -1.65
        },
        "GU/JH": {
          "dH": -11.2,
          "dS": -28.3,
          "dG": -2.46
        },
        "GG/JJ": {
          "dH": -12.9,
          "dS": -31.3,
          "dG": -3.2
        },
        "GC/JK": {
          "dH": -15.1,
          "dS": -37.4,
          "dG": -3.5
        },
        "GA/JL": {
          "dH": -15.0,
          "dS": -41.0,
          "dG": -2.34
        },
        "CU/KH": {
          "dH": -9.6,
          "dS": -25.0,
          "dG": -1.83
        },
        "CG/KJ": {
          "dH": -10.9,
          "dS": -24.8,
          "dG": -3.2
        },
        "CC/KK": {
          "dH": -12.9,
          "dS": -30.2,
          "dG": -3.54
        },
        "CA/KL": {
          "dH": -11.7,
          "dS": -30.3,
          "dG": -2.3
        },
        "AU/LH": {
          "dH": -12.8,
          "dS": -37.4,
          "dG": -1.25
        },
        "AG/LJ": {
          "dH": -9.6,
          "dS": -24.1,
          "dG": -2.11
        },
        "AC/LK": {
          "dH": -11.2,
          "dS": -28.8,
          "dG": -2.27
        },
        "AA/LL": {
          "dH": -11.5,
          "dS": -33.8,
          "dG": -1.03
        }
      },
      "corrections": {
        "initiation": {
          "dH": 3.6,
          "dS": -1.4,
          "dG": 4.04
        },
        "per terminal GJ or CK": {
          "dH": 0.0,
          "dS": 0.9,
          "dG": -0.27
        },
        "per terminal AL or UH": {
          "dH": 2.9,
          "dS": 8.9,
          "dG": 0.14
        },
        "Self-complementary": {
          "dH": 0.0,
          "dS": -1.4,
          "dG": 0.43
        }
      }
    },
    "RRHD_PEG": {
      "label": "RRHD_PEG",
      "entries": {
        "UU/HH": {
          "dH": -10.0,
          "dS": -30.2,
          "dG": -0.63
        },
        "UG/HJ": {
          "dH": -12.1,
          "dS": -31.2,
          "dG": -2.41
        },
        "UC/HK": {
          "dH": -11.7,
          "dS": -29.6,
          "dG": -2.52
        },
        "UA/HL": {
          "dH": -11.1,
          "dS": -31.4,
          "dG": -1.37
        },
        "GU/JH": {
          "dH": -10.7,
          "dS": -28.3,
          "dG": -1.94
        },
        "GG/JJ": {
          "dH": -14.8,
          "dS": -36.9,
          "dG": -3.36
        },
        "GC/JK": {
          "dH": -13.8,
          "dS": -34.3,
          "dG": -3.16
        },
        "GA/JL": {
          "dH": -11.7,
          "dS": -29.1,
          "dG": -2.68
        },
        "CU/KH": {
          "dH": -11.2,
          "dS": -29.2,
          "dG": -2.16
        },
        "CG/KJ": {
          "dH": -11.1,
          "dS": -25.4,
          "dG": -3.23
        },
        "CC/KK": {
          "dH": -14.8,
          "dS": -37.5,
          "dG": -3.18
        },
        "CA/KL": {
          "dH": -12.1,
          "dS": -31.7,
          "dG": -2.27
        },
        "AU/LH": {
          "dH": -10.4,
          "dS": -31.5,
          "dG": -0.61
        },
        "AG/LJ": {
          "dH": -11.2,
          "dS": -29.9,
          "dG": -1.92
        },
        "AC/LK": {
          "dH": -10.7,
          "dS": -27.8,
          "dG": -2.07
        },
        "AA/LL": {
          "dH": -10.0,
          "dS": -30.1,
          "dG": -0.67
        }
      },
      "corrections": {
        "initiation": {
          "dH": 4.6,
          "dS": -2.6,
          "dG": 5.4
        },
        "per terminal GJ or CK": {
          "dH": 0.0,
          "dS": 0.6,
          "dG": -0.2
        },
        "per terminal AL or UH": {
          "dH": 5.5,
          "dS": 17.2,
          "dG": 0.22
        },
        "Self-complementary": {
          "dH": 0.0,
          "dS": -1.4,
          "dG": 0.43
        }
      }
    },
    "MRDD_dilute": {
      "label": "MRDD_dilute",
      "entries": {
        "dTdT/HH": {
          "dH": -8.2,
          "dS": -23.0,
          "dG": -1.1
        },
        "dTdG/HJ": {
          "dH": -11.1,
          "dS": -30.5,
          "dG": -1.65
        },
        "dTdC/HK": {
          "dH": -10.2,
          "dS": -28.4,
          "dG": -1.39
        },
        "dTdA/HL": {
          "dH": -6.1,
          "dS": -16.4,
          "dG": -1.03
        },
        "dGdT/JH": {
          "dH": -9.8,
          "dS": -26.6,
          "dG": -1.59
        },
        "dGdG/JJ": {
          "dH": -9.9,
          "dS": -24.7,
          "dG": -2.27
        },
        "dGdC/JK": {
          "dH": -9.0,
          "dS": -23.7,
          "dG": -1.65
        },
        "dGdA/JL": {
          "dH": -7.5,
          "dS": -22.4,
          "dG": -0.51
        },
        "dCdT/KH": {
          "dH": -10.5,
          "dS": -28.5,
          "dG": -1.64
        },
        "dCdG/KJ": {
          "dH": -10.7,
          "dS": -27.8,
          "dG": -2.06
        },
        "dCdC/KK": {
          "dH": -14.1,
          "dS": -37.5,
          "dG": -2.45
        },
        "dCdA/KL": {
          "dH": -9.9,
          "dS": -27.2,
          "dG": -1.43
        },
        "dAdT/LH": {
          "dH": -12.4,
          "dS": -36.5,
          "dG": -1.05
        },
        "dAdG/LJ": {
          "dH": -6.6,
          "dS": -16.6,
          "dG": -1.43
        },
        "dAdC/LK": {
          "dH": -9.3,
          "dS": -24.4,
          "dG": -1.74
        },
        "dAdA/LL": {
          "dH": -7.8,
          "dS": -24.9,
          "dG": -0.06
        }
      },
      "corrections": {
        "initiation with dGCE or dCGE": {
          "dH": -0.7,
          "dS": -6.7,
          "dG": 1.37
        },
        "initiation with dAUE and dTAE": {
          "dH": -1.3,
          "dS": -10.2,
          "dG": 1.87
        }
      }
    },
    "MRDD_PEG": {
      "label": "MRDD_PEG",
      "entries": {
        "dTdT/HH": {
          "dH": -7.1,
          "dS": -20.7,
          "dG": -0.64
        },
        "dTdG/HJ": {
          "dH": -9.7,
          "dS": -27.5,
          "dG": -1.23
        },
        "dTdC/HK": {
          "dH": -8.2,
          "dS": -22.2,
          "dG": -1.35
        },
        "dTdA/HL": {
          "dH": -7.6,
          "dS": -23.7,
          "dG": -0.26
        },
        "dGdT/JH": {
          "dH": -9.0,
          "dS": -26.8,
          "dG": -0.68
        },
        "dGdG/JJ": {
          "dH": -8.2,
          "dS": -20.0,
          "dG": -1.95
        },
        "dGdC/JK": {
          "dH": -7.8,
          "dS": -20.7,
          "dG": -1.4
        },
        "dGdA/JL": {
          "dH": -8.7,
          "dS": -26.8,
          "dG": -0.37
        },
        "dCdT/KH": {
          "dH": -7.4,
          "dS": -20.4,
          "dG": -1.06
        },
        "dCdG/KJ": {
          "dH": -8.8,
          "dS": -22.2,
          "dG": -1.93
        },
        "dCdC/KK": {
          "dH": -12.6,
          "dS": -33.4,
          "dG": -2.25
        },
        "dCdA/KL": {
          "dH": -12.5,
          "dS": -37.5,
          "dG": -0.84
        },
        "dAdT/LH": {
          "dH": -7.7,
          "dS": -24.0,
          "dG": -0.26
        },
        "dAdG/LJ": {
          "dH": -5.7,
          "dS": -13.9,
          "dG": -1.4
        },
        "dAdC/LK": {
          "dH": -8.1,
          "dS": -21.0,
          "dG": -1.57
        },
        "dAdA/LL": {
          "dH": -7.2,
          "dS": -22.7,
          "dG": -0.17
        }
      },
      "corrections": {
        "initiation with dGCE or dCGE": {
          "dH": -5.0,
          "dS": -18.4,
          "dG": 0.68
        },
        "initiation with dAUE and dTAE": {
          "dH": -3.3,
          "dS": -14.0,
          "dG": 1.06
        }
      }
    },
    "ALT_dilute": {
      "label": "ALT_dilute",
      "entries": {
        "UU/HA": {
          "dH": -11.1,
          "dS": -32.1,
          "dG": -1.16
        },
        "UG/HC": {
          "dH": -11.7,
          "dS": -32.0,
          "dG": -1.79
        },
        "UC/HG": {
          "dH": -14.8,
          "dS": -40.3,
          "dG": -2.29
        },
        "UA/HU": {
          "dH": -11.5,
          "dS": -31.9,
          "dG": -1.63
        },
        "GU/JA": {
          "dH": -11.2,
          "dS": -29.1,
          "dG": -2.17
        },
        "GG/JC": {
          "dH": -12.9,
          "dS": -31.2,
          "dG": -3.23
        },
        "GC/JG": {
          "dH": -15.1,
          "dS": -37.9,
          "dG": -3.36
        },
        "GA/JU": {
          "dH": -14.8,
          "dS": -40.1,
          "dG": -2.35
        },
        "CU/KA": {
          "dH": -9.6,
          "dS": -25.0,
          "dG": -1.87
        },
        "CG/KC": {
          "dH": -10.9,
          "dS": -27.0,
          "dG": -2.53
        },
        "CC/KG": {
          "dH": -12.9,
          "dS": -31.5,
          "dG": -3.13
        },
        "CA/KU": {
          "dH": -11.7,
          "dS": -31.6,
          "dG": -1.91
        },
        "AU/LA": {
          "dH": -8.2,
          "dS": -24.0,
          "dG": -0.77
        },
        "AG/LC": {
          "dH": -10.5,
          "dS": -27.3,
          "dG": -2.02
        },
        "AC/LG": {
          "dH": -11.2,
          "dS": -28.8,
          "dG": -2.26
        },
        "AA/LU": {
          "dH": -11.6,
          "dS": -34.2,
          "dG": -0.97
        },
        "UU/AH": {
          "dH": -12.8,
          "dS": -37.6,
          "dG": -1.15
        },
        "UG/AJ": {
          "dH": -13.0,
          "dS": -36.0,
          "dG": -1.86
        },
        "UC/AK": {
          "dH": -14.8,
          "dS": -40.3,
          "dG": -2.31
        },
        "UA/AL": {
          "dH": -11.5,
          "dS": -32.0,
          "dG": -1.58
        },
        "GU/CH": {
          "dH": -11.2,
          "dS": -29.2,
          "dG": -2.16
        },
        "GG/CJ": {
          "dH": -12.9,
          "dS": -31.5,
          "dG": -3.12
        },
        "GC/CK": {
          "dH": -15.1,
          "dS": -38.0,
          "dG": -3.32
        },
        "GA/CL": {
          "dH": -15.5,
          "dS": -42.1,
          "dG": -2.46
        },
        "CU/GH": {
          "dH": -9.6,
          "dS": -25.0,
          "dG": -1.85
        },
        "CG/GJ": {
          "dH": -10.9,
          "dS": -27.9,
          "dG": -2.24
        },
        "CC/GK": {
          "dH": -12.9,
          "dS": -31.2,
          "dG": -3.21
        },
        "CA/GL": {
          "dH": -11.7,
          "dS": -29.8,
          "dG": -2.46
        },
        "AU/UH": {
          "dH": -8.1,
          "dS": -23.1,
          "dG": -0.95
        },
        "AG/UJ": {
          "dH": -9.6,
          "dS": -24.3,
          "dG": -2.05
        },
        "AC/UK": {
          "dH": -11.2,
          "dS": -29.1,
          "dG": -2.18
        },
        "AA/UL": {
          "dH": -10.7,
          "dS": -31.7,
          "dG": -0.86
        }
      },
      "corrections": {
        "initiation": {
          "dH": 3.6,
          "dS": -1.4,
          "dG": 4.04
        },
        "per terminal AU": {
          "dH": 3.7,
          "dS": 10.5,
          "dG": 0.45
        },
        "per terminal GC": {
          "dH": 0.0,
          "dS": 0.0,
          "dG": 0.0
        },
        "per terminal GJ or CK": {
          "dH": 0.0,
          "dS": 0.9,
          "dG": -0.27
        },
        "per terminal AL or UH": {
          "dH": 2.9,
          "dS": 8.9,
          "dG": 0.14
        },
        "Self-complementary": {
          "dH": 0.0,
          "dS": -1.4,
          "dG": 0.43
        }
      }
    },
    "ALT_PEG": {
      "label": "ALT_PEG",
      "entries": {
        "UU/HA": {
          "dH": -10.0,
          "dS": -30.1,
          "dG": -0.66
        },
        "UG/HC": {
          "dH": -12.1,
          "dS": -31.9,
          "dG": -2.2
        },
        "UC/HG": {
          "dH": -11.7,
          "dS": -29.8,
          "dG": -2.49
        },
        "UA/HU": {
          "dH": -11.1,
          "dS": -31.1,
          "dG": -1.48
        },
        "GU/JA": {
          "dH": -10.7,
          "dS": -28.6,
          "dG": -1.82
        },
        "GG/JC": {
          "dH": -15.6,
          "dS": -40.4,
          "dG": -3.01
        },
        "GC/JG": {
          "dH": -13.8,
          "dS": -34.4,
          "dG": -3.12
        },
        "GA/JU": {
          "dH": -11.7,
          "dS": -30.1,
          "dG": -2.35
        },
        "CU/KA": {
          "dH": -11.2,
          "dS": -30.0,
          "dG": -1.89
        },
        "CG/KC": {
          "dH": -11.1,
          "dS": -27.9,
          "dG": -2.43
        },
        "CC/KG": {
          "dH": -14.8,
          "dS": -38.4,
          "dG": -2.9
        },
        "CA/KU": {
          "dH": -12.1,
          "dS": -32.0,
          "dG": -2.18
        },
        "AU/LA": {
          "dH": -10.1,
          "dS": -30.5,
          "dG": -0.65
        },
        "AG/LC": {
          "dH": -11.2,
          "dS": -30.2,
          "dG": -1.82
        },
        "AC/LG": {
          "dH": -10.7,
          "dS": -28.5,
          "dG": -1.87
        },
        "AA/LU": {
          "dH": -10.4,
          "dS": -31.3,
          "dG": -0.63
        },
        "UU/AH": {
          "dH": -10.4,
          "dS": -31.2,
          "dG": -0.73
        },
        "UG/AJ": {
          "dH": -12.1,
          "dS": -32.0,
          "dG": -2.16
        },
        "UC/AK": {
          "dH": -11.7,
          "dS": -29.9,
          "dG": -2.42
        },
        "UA/AL": {
          "dH": -11.1,
          "dS": -31.4,
          "dG": -1.36
        },
        "GU/CH": {
          "dH": -10.7,
          "dS": -28.5,
          "dG": -1.88
        },
        "GG/CJ": {
          "dH": -14.8,
          "dS": -37.9,
          "dG": -3.05
        },
        "GC/CK": {
          "dH": -13.8,
          "dS": -34.5,
          "dG": -3.1
        },
        "GA/CL": {
          "dH": -11.8,
          "dS": -30.4,
          "dG": -2.41
        },
        "CU/GH": {
          "dH": -11.2,
          "dS": -30.1,
          "dG": -1.86
        },
        "CG/GJ": {
          "dH": -11.1,
          "dS": -28.7,
          "dG": -2.2
        },
        "CC/GK": {
          "dH": -14.8,
          "dS": -38.1,
          "dG": -2.99
        },
        "CA/GL": {
          "dH": -12.1,
          "dS": -30.9,
          "dG": -2.52
        },
        "AU/UH": {
          "dH": -10.6,
          "dS": -32.2,
          "dG": -0.58
        },
        "AG/UJ": {
          "dH": -11.2,
          "dS": -29.5,
          "dG": -2.04
        },
        "AC/UK": {
          "dH": -11.5,
          "dS": -31.0,
          "dG": -1.86
        },
        "AA/UL": {
          "dH": -10.0,
          "dS": -30.2,
          "dG": -0.64
        }
      },
      "corrections": {
        "initiation": {
          "dH": 4.6,
          "dS": -2.6,
          "dG": 5.4
        },
        "per terminal AU": {
          "dH": 6.5,
          "dS": 18.2,
          "dG": 0.85
        },
        "per terminal GC": {
          "dH": 0.0,
          "dS": 0.0,
          "dG": 0.0
        },
        "per terminal GJ or CK": {
          "dH": 0.0,
          "dS": 0.6,
          "dG": -0.2
        },
        "per terminal AL or UH": {
          "dH": 5.5,
          "dS": 17.2,
          "dG": 0.22
        },
        "Self-complementary": {
          "dH": 0.0,
          "dS": -1.4,
          "dG": 0.43
        }
      }
    },
    "unmodified_dilute": {
      "label": "unmodified_dilute",
      "entries": {
        "Sequence": {
          "dH": -1.0,
          "dS": -1.0,
          "dG": 37.0
        },
        "r(AA/UU)": {
          "dH": -10.7,
          "dS": -32.2,
          "dG": -0.7
        },
        "r(CA/GU)": {
          "dH": -11.7,
          "dS": -32.0,
          "dG": -1.78
        },
        "r(GA/CU)": {
          "dH": -14.8,
          "dS": -40.6,
          "dG": -2.22
        },
        "r(UA/AU)": {
          "dH": -11.5,
          "dS": -32.9,
          "dG": -1.3
        },
        "r(GU/CA)": {
          "dH": -11.2,
          "dS": -29.2,
          "dG": -2.14
        },
        "r(GG/CC)": {
          "dH": -12.9,
          "dS": -31.6,
          "dG": -3.1
        },
        "r(GC/CG)": {
          "dH": -15.1,
          "dS": -38.0,
          "dG": -3.3
        },
        "r(CU/GA)": {
          "dH": -9.6,
          "dS": -25.1,
          "dG": -1.8
        },
        "r(CG/GC)": {
          "dH": -10.9,
          "dS": -28.1,
          "dG": -2.18
        },
        "r(AU/UA)": {
          "dH": -7.6,
          "dS": -22.8,
          "dG": -0.52
        },
        "initiation": {
          "dH": 3.6,
          "dS": -1.5,
          "dG": 4.09
        },
        "per terminal AU": {
          "dH": 3.7,
          "dS": 10.5,
          "dG": 0.45
        },
        "per terminal GC": {
          "dH": 0.0,
          "dS": 0.0,
          "dG": 0.0
        },
        "Self-complementary": {
          "dH": 0.0,
          "dS": -1.4,
          "dG": 0.43
        }
      },
      "corrections": {
        "initiation": {
          "dH": 3.6,
          "dS": -1.5,
          "dG": 4.09
        },
        "per terminal AU": {
          "dH": 3.7,
          "dS": 10.5,
          "dG": 0.45
        },
        "per terminal GC": {
          "dH": 0.0,
          "dS": 0.0,
          "dG": 0.0
        },
        "Self-complementary": {
          "dH": 0.0,
          "dS": -1.4,
          "dG": 0.43
        }
      }
    },
    "unmodified_PEG": {
      "label": "unmodified_PEG",
      "entries": {
        "Sequence": {
          "dH": -1.0,
          "dS": -1.0,
          "dG": 37.0
        },
        "r(AA/UU)": {
          "dH": -10.0,
          "dS": -30.4,
          "dG": -0.57
        },
        "r(CA/GU)": {
          "dH": -12.1,
          "dS": -32.1,
          "dG": -2.14
        },
        "r(GA/CU)": {
          "dH": -11.7,
          "dS": -30.5,
          "dG": -2.24
        },
        "r(UA/AU)": {
          "dH": -11.1,
          "dS": -31.5,
          "dG": -1.33
        },
        "r(GU/CA)": {
          "dH": -10.7,
          "dS": -28.7,
          "dG": -1.8
        },
        "r(GG/CC)": {
          "dH": -14.8,
          "dS": -38.4,
          "dG": -2.89
        },
        "r(GC/CG)": {
          "dH": -13.8,
          "dS": -34.6,
          "dG": -3.07
        },
        "r(CU/GA)": {
          "dH": -11.2,
          "dS": -30.4,
          "dG": -1.77
        },
        "r(CG/GC)": {
          "dH": -11.1,
          "dS": -28.8,
          "dG": -2.16
        },
        "r(AU/UA)": {
          "dH": -10.1,
          "dS": -30.8,
          "dG": -0.55
        },
        "initiation": {
          "dH": 4.6,
          "dS": -2.9,
          "dG": 5.5
        },
        "per terminal AU": {
          "dH": 6.5,
          "dS": 18.2,
          "dG": 0.85
        },
        "per terminal GC": {
          "dH": 0.0,
          "dS": 0.0,
          "dG": 0.0
        },
        "Self-complementary": {
          "dH": 0.0,
          "dS": -1.4,
          "dG": 0.43
        }
      },
      "corrections": {
        "initiation": {
          "dH": 4.6,
          "dS": -2.9,
          "dG": 5.5
        },
        "per terminal AU": {
          "dH": 6.5,
          "dS": 18.2,
          "dG": 0.85
        },
        "per terminal GC": {
          "dH": 0.0,
          "dS": 0.0,
          "dG": 0.0
        },
        "Self-complementary": {
          "dH": 0.0,
          "dS": -1.4,
          "dG": 0.43
        }
      }
    },
    "RNA_DNA_dilute": {
      "label": "RNA_DNA_dilute",
      "entries": {
        "rAA/dTT": {
          "dH": -7.8,
          "dS": -22.9,
          "dG": -0.7
        },
        "rAC/dGT": {
          "dH": -10.1,
          "dS": -27.3,
          "dG": -1.5
        },
        "rAG/dCT": {
          "dH": -9.4,
          "dS": -26.2,
          "dG": -1.3
        },
        "rAU/dAT": {
          "dH": -5.8,
          "dS": -17.5,
          "dG": -0.4
        },
        "rCA/dTG": {
          "dH": -9.8,
          "dS": -27.4,
          "dG": -1.2
        },
        "rCC/dGG": {
          "dH": -9.5,
          "dS": -24.8,
          "dG": -1.7
        },
        "rCG/dCG": {
          "dH": -9.0,
          "dS": -24.3,
          "dG": -1.4
        },
        "rCU/dAG": {
          "dH": -6.1,
          "dS": -17.9,
          "dG": -0.4
        },
        "rGA/dTC": {
          "dH": -8.6,
          "dS": -22.7,
          "dG": -1.5
        },
        "rGC/dGC": {
          "dH": -10.6,
          "dS": -27.7,
          "dG": -2.0
        },
        "rGG/dCC": {
          "dH": -13.3,
          "dS": -35.7,
          "dG": -2.3
        },
        "rGU/dAC": {
          "dH": -9.3,
          "dS": -25.5,
          "dG": -1.4
        },
        "rUA/dTA": {
          "dH": -6.6,
          "dS": -19.7,
          "dG": -0.5
        },
        "rUC/dGA": {
          "dH": -6.5,
          "dS": -16.3,
          "dG": -1.4
        },
        "rUG/dCA": {
          "dH": -8.9,
          "dS": -23.3,
          "dG": -1.6
        },
        "rUU/dAA": {
          "dH": -7.4,
          "dS": -24.3,
          "dG": 0.2
        },
        "init. rG−dC and rC−dG": {
          "dH": 0.0,
          "dS": -4.9,
          "dG": 2.0
        },
        "init. rA−dT or rU−dA": {
          "dH": 0.0,
          "dS": -7.0,
          "dG": 2.6
        },
        "Self-complementary": {
          "dH": 0.0,
          "dS": -1.4,
          "dG": 0.43
        }
      },
      "corrections": {
        "init. rG−dC and rC−dG": {
          "dH": 0.0,
          "dS": -4.9,
          "dG": 2.0
        },
        "init. rA−dT or rU−dA": {
          "dH": 0.0,
          "dS": -7.0,
          "dG": 2.6
        },
        "Self-complementary": {
          "dH": 0.0,
          "dS": -1.4,
          "dG": 0.43
        }
      }
    },
    "RNA_DNA_PEG": {
      "label": "RNA_DNA_PEG",
      "entries": {
        "rAA/dTT": {
          "dH": -6.6,
          "dS": -19.8,
          "dG": -0.46
        },
        "rAC/dGT": {
          "dH": -8.3,
          "dS": -23.0,
          "dG": -1.17
        },
        "rAG/dCT": {
          "dH": -7.7,
          "dS": -20.7,
          "dG": -1.28
        },
        "rAU/dAT": {
          "dH": -7.6,
          "dS": -24.0,
          "dG": -0.16
        },
        "rCA/dTG": {
          "dH": -9.0,
          "dS": -27.2,
          "dG": -0.56
        },
        "rCC/dGG": {
          "dH": -8.1,
          "dS": -20.5,
          "dG": -1.74
        },
        "rCG/dCG": {
          "dH": -7.8,
          "dS": -21.5,
          "dG": -1.13
        },
        "rCU/dAG": {
          "dH": -5.3,
          "dS": -16.5,
          "dG": -0.18
        },
        "rGA/dTC": {
          "dH": -6.8,
          "dS": -19.2,
          "dG": -0.85
        },
        "rGC/dGC": {
          "dH": -8.6,
          "dS": -21.7,
          "dG": -1.87
        },
        "rGG/dCC": {
          "dH": -11.5,
          "dS": -30.9,
          "dG": -1.92
        },
        "rGU/dAC": {
          "dH": -7.1,
          "dS": -20.2,
          "dG": -0.83
        },
        "rUA/dTA": {
          "dH": -7.3,
          "dS": -22.9,
          "dG": -0.2
        },
        "rUC/dGA": {
          "dH": -5.7,
          "dS": -13.9,
          "dG": -1.39
        },
        "rUG/dCA": {
          "dH": -8.0,
          "dS": -21.5,
          "dG": -1.33
        },
        "rUU/dAA": {
          "dH": -7.2,
          "dS": -22.7,
          "dG": -0.16
        },
        "init. rG−dC and rC−dG": {
          "dH": -5.0,
          "dS": -19.7,
          "dG": 1.11
        },
        "init. rA−dT or rU−dA": {
          "dH": -3.0,
          "dS": -13.9,
          "dG": 1.31
        },
        "Self-complementary": {
          "dH": 0.0,
          "dS": -1.4,
          "dG": 0.43
        }
      },
      "corrections": {
        "init. rG−dC and rC−dG": {
          "dH": -5.0,
          "dS": -19.7,
          "dG": 1.11
        },
        "init. rA−dT or rU−dA": {
          "dH": -3.0,
          "dS": -13.9,
          "dG": 1.31
        },
        "Self-complementary": {
          "dH": 0.0,
          "dS": -1.4,
          "dG": 0.43
        }
      }
    },
    "MOE_DNA_dilute": {
      "label": "MOE_DNA_dilute",
      "entries": {
        "UU/HdA": {
          "dH": -8.3,
          "dS": -23.9,
          "dG": -0.9
        },
        "UG/HdC": {
          "dH": -12.4,
          "dS": -34.1,
          "dG": -1.83
        },
        "UC/HdG": {
          "dH": -8.8,
          "dS": -21.2,
          "dG": -2.0
        },
        "UA/HdT": {
          "dH": -8.1,
          "dS": -21.0,
          "dG": -1.51
        },
        "GU/JdA": {
          "dH": -11.3,
          "dS": -28.6,
          "dG": -2.39
        },
        "GG/JdC": {
          "dH": -14.9,
          "dS": -39.8,
          "dG": -2.66
        },
        "GC/JdG": {
          "dH": -11.5,
          "dS": -28.3,
          "dG": -2.7
        },
        "GA/JdT": {
          "dH": -9.1,
          "dS": -24.1,
          "dG": -1.58
        },
        "CU/KdA": {
          "dH": -7.0,
          "dS": -18.9,
          "dG": -1.1
        },
        "CG/KdC": {
          "dH": -9.4,
          "dS": -24.5,
          "dG": -1.86
        },
        "CC/KdG": {
          "dH": -13.4,
          "dS": -36.8,
          "dG": -2.0
        },
        "CA/KdT": {
          "dH": -10.2,
          "dS": -28.7,
          "dG": -1.28
        },
        "AU/LdA": {
          "dH": -7.2,
          "dS": -21.5,
          "dG": -0.59
        },
        "AG/LdC": {
          "dH": -9.6,
          "dS": -26.5,
          "dG": -1.37
        },
        "AC/LdG": {
          "dH": -10.2,
          "dS": -26.6,
          "dG": -1.95
        },
        "AA/LdT": {
          "dH": -8.9,
          "dS": -26.0,
          "dG": -0.84
        },
        "UU/dAH": {
          "dH": -13.0,
          "dS": -39.9,
          "dG": -0.6
        },
        "UG/dAJ": {
          "dH": -9.5,
          "dS": -25.1,
          "dG": -1.78
        },
        "UC/dAK": {
          "dH": -13.3,
          "dS": -36.4,
          "dG": -1.89
        },
        "UA/dAL": {
          "dH": -6.8,
          "dS": -19.9,
          "dG": -0.68
        },
        "GU/dCH": {
          "dH": -11.7,
          "dS": -30.7,
          "dG": -2.24
        },
        "GG/dCJ": {
          "dH": -14.4,
          "dS": -38.6,
          "dG": -2.5
        },
        "GC/dCK": {
          "dH": -10.9,
          "dS": -26.7,
          "dG": -2.55
        },
        "GA/dCL": {
          "dH": -9.5,
          "dS": -25.8,
          "dG": -1.53
        },
        "CU/dGH": {
          "dH": -9.4,
          "dS": -24.8,
          "dG": -1.52
        },
        "CG/dGJ": {
          "dH": -9.2,
          "dS": -24.4,
          "dG": -1.63
        },
        "CC/dGK": {
          "dH": -19.1,
          "dS": -52.7,
          "dG": -3.04
        },
        "CA/dGL": {
          "dH": -13.1,
          "dS": -35.6,
          "dG": -1.98
        },
        "AU/dTH": {
          "dH": -6.5,
          "dS": -18.5,
          "dG": -0.78
        },
        "AG/dTJ": {
          "dH": -14.7,
          "dS": -40.7,
          "dG": -2.27
        },
        "AC/dTK": {
          "dH": -10.7,
          "dS": -29.5,
          "dG": -1.56
        },
        "AA/dTL": {
          "dH": -8.4,
          "dS": -24.4,
          "dG": -0.76
        }
      }
    },
    "MOE_DNA_PEG": {
      "label": "MOE_DNA_PEG",
      "entries": {
        "UU/HdA": {
          "dH": -7.8,
          "dS": -23.7,
          "dG": -0.5
        },
        "UG/HdC": {
          "dH": -11.0,
          "dS": -30.5,
          "dG": -1.58
        },
        "UC/HdG": {
          "dH": -7.9,
          "dS": -19.4,
          "dG": -1.9
        },
        "UA/HdT": {
          "dH": -11.2,
          "dS": -33.1,
          "dG": -0.94
        },
        "GU/JdA": {
          "dH": -11.5,
          "dS": -33.8,
          "dG": -1.07
        },
        "GG/JdC": {
          "dH": -17.4,
          "dS": -47.1,
          "dG": -2.74
        },
        "GC/JdG": {
          "dH": -11.7,
          "dS": -29.5,
          "dG": -2.55
        },
        "GA/JdT": {
          "dH": -7.3,
          "dS": -20.6,
          "dG": -0.95
        },
        "CU/KdA": {
          "dH": -7.6,
          "dS": -22.6,
          "dG": -0.61
        },
        "CG/KdC": {
          "dH": -8.2,
          "dS": -22.3,
          "dG": -1.29
        },
        "CC/KdG": {
          "dH": -15.7,
          "dS": -44.0,
          "dG": -2.02
        },
        "CA/KdT": {
          "dH": -9.4,
          "dS": -27.5,
          "dG": -0.85
        },
        "AU/LdA": {
          "dH": -8.4,
          "dS": -26.0,
          "dG": -0.35
        },
        "AG/LdC": {
          "dH": -8.2,
          "dS": -22.0,
          "dG": -1.33
        },
        "AC/LdG": {
          "dH": -9.0,
          "dS": -24.1,
          "dG": -1.51
        },
        "AA/LdT": {
          "dH": -7.2,
          "dS": -21.4,
          "dG": -0.57
        },
        "UU/dAH": {
          "dH": -9.1,
          "dS": -27.9,
          "dG": -0.47
        },
        "UG/dAJ": {
          "dH": -8.9,
          "dS": -24.0,
          "dG": -1.49
        },
        "UC/dAK": {
          "dH": -9.3,
          "dS": -23.6,
          "dG": -2.01
        },
        "UA/dAL": {
          "dH": -7.8,
          "dS": -24.1,
          "dG": -0.28
        },
        "GU/dCH": {
          "dH": -11.7,
          "dS": -33.8,
          "dG": -1.23
        },
        "GG/dCJ": {
          "dH": -15.2,
          "dS": -41.6,
          "dG": -2.3
        },
        "GC/dCK": {
          "dH": -9.6,
          "dS": -24.0,
          "dG": -2.16
        },
        "GA/dCL": {
          "dH": -7.5,
          "dS": -21.0,
          "dG": -1.03
        },
        "CU/dGH": {
          "dH": -7.5,
          "dS": -21.2,
          "dG": -0.95
        },
        "CG/dGJ": {
          "dH": -8.7,
          "dS": -23.6,
          "dG": -1.34
        },
        "CC/dGK": {
          "dH": -18.4,
          "dS": -49.0,
          "dG": -3.2
        },
        "CA/dGL": {
          "dH": -13.3,
          "dS": -36.7,
          "dG": -1.95
        },
        "AU/dTH": {
          "dH": -8.0,
          "dS": -24.5,
          "dG": -0.43
        },
        "AG/dTJ": {
          "dH": -16.0,
          "dS": -41.7,
          "dG": -3.05
        },
        "AC/dTK": {
          "dH": -8.9,
          "dS": -24.4,
          "dG": -1.34
        },
        "AA/dTL": {
          "dH": -7.0,
          "dS": -20.5,
          "dG": -0.62
        }
      }
    }
  },
  "ps_correction": {
    "DNA": {
      "dilute": {
        "dH": 0.279,
        "dS": 0.309,
        "dG": 0.183
      },
      "PEG": {
        "dH": 0.165,
        "dS": 0.244,
        "dG": 0.089
      }
    },
    "RNA": {
      "dilute": {
        "dH": -0.015,
        "dS": -0.625,
        "dG": 0.179
      },
      "PEG": {
        "dH": 0.084,
        "dS": -0.138,
        "dG": 0.127
      }
    },
    "unit_dH": "kcal mol-1 per PS linkage",
    "unit_dS": "cal mol-1 K-1 per PS linkage",
    "unit_dG": "kcal mol-1 per PS linkage",
    "temperature_K": 310.15,
    "applies_to": "Strand A only; all L-1 linkages PS by default",
    "method": "Empirical per-linkage thermodynamic PS corrections; dG37 = dH - 310.15*dS/1000",
    "source": "Table S28, updated 23 December 2026"
  }
};
