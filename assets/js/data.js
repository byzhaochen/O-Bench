window.OBENCH_DATA = {
  "fig2Examples": [
    {
      "key": "bri",
      "sample_id": "sa_10261176_obj_0",
      "task": "BRI",
      "taskFull": "Binary Relationship Identification",
      "tier": "Basic",
      "sceneTitle": "Sailboat & Opera House",
      "occ_rate": 21.3,
      "defaultSplit": 68,
      "occ_img": "assets/img/fig2/bri_occ.jpg",
      "orig_img": "assets/img/fig2/bri_orig.jpg",
      "question": "Is the modern building partially occluded by the sailboat?",
      "options": [
        {
          "key": "A",
          "text": "Yes"
        },
        {
          "key": "B",
          "text": "No"
        }
      ],
      "answer": "A",
      "correct_cnt": 11,
      "total_models": 22
    },
    {
      "key": "oi",
      "sample_id": "sa_10173293_obj_0",
      "task": "OI",
      "taskFull": "Occlusion Identification",
      "tier": "Basic",
      "sceneTitle": "Lavender & Oil Bottle",
      "occ_rate": 5.8,
      "defaultSplit": 54,
      "occ_img": "assets/img/fig2/oi_occ.jpg",
      "orig_img": "assets/img/fig2/oi_orig.jpg",
      "question": "Is the bottle partially occluded?",
      "options": [
        {
          "key": "A",
          "text": "Yes"
        },
        {
          "key": "B",
          "text": "No"
        }
      ],
      "answer": "A",
      "correct_cnt": 11,
      "total_models": 22
    },
    {
      "key": "gd",
      "sample_id": "sa_2958808_obj_0",
      "task": "GD",
      "taskFull": "Gestalt Description",
      "tier": "Advanced",
      "sceneTitle": "Bicycle Handlebar & Sign Board",
      "occ_rate": 43.9,
      "defaultSplit": 76,
      "occ_img": "assets/img/fig2/gd_occ.jpg",
      "orig_img": "assets/img/fig2/gd_orig.jpg",
      "question": "Which of the following descriptions of the complete appearance of the frontmost sign board is correct?",
      "options": [
        {
          "key": "A",
          "text": "This sign features a pure blue background with a white circular wheelchair symbol and an angular seated person symbol."
        },
        {
          "key": "B",
          "text": "This sign features a pure blue background with a white semi-circular wheelchair symbol and a rounded seated person symbol."
        },
        {
          "key": "C",
          "text": "This sign features a pure blue background with a white circular wheelchair symbol and a rounded seated person symbol."
        },
        {
          "key": "D",
          "text": "This sign features a pure blue background with a white semi-circular wheelchair symbol and an angular seated person symbol."
        }
      ],
      "answer": "D",
      "correct_cnt": 1,
      "total_models": 22
    },
    {
      "key": "gr",
      "sample_id": "sa_10195099_obj_0",
      "task": "GR",
      "taskFull": "Gestalt Reasoning",
      "tier": "Advanced",
      "sceneTitle": "Gauge Pole & Tanker Truck",
      "occ_rate": 4.0,
      "defaultSplit": 31,
      "occ_img": "assets/img/fig2/gr_occ.jpg",
      "orig_img": "assets/img/fig2/gr_orig.jpg",
      "question": "How many tires are there on the truck?",
      "options": [
        {
          "key": "A",
          "text": "10"
        },
        {
          "key": "B",
          "text": "6"
        },
        {
          "key": "C",
          "text": "5"
        },
        {
          "key": "D",
          "text": "12"
        }
      ],
      "answer": "D",
      "correct_cnt": 2,
      "total_models": 22
    },
    {
      "key": "ore",
      "sample_id": "sa_10359705_obj_0",
      "task": "ORE",
      "taskFull": "Occlusion Rate Estimation",
      "tier": "Advanced",
      "sceneTitle": "Scooter & Graffiti Van",
      "occ_rate": 11.1,
      "defaultSplit": 43,
      "occ_img": "assets/img/fig2/ore_occ.jpg",
      "orig_img": "assets/img/fig2/ore_orig.jpg",
      "question": "The occlusion rate of an object is equal to the ratio of its occluded pixels to its gestalt pixels. What is the occlusion rate of the van with graffiti?",
      "options": [
        {
          "key": "A",
          "text": "[5%, 10%)"
        },
        {
          "key": "B",
          "text": "[10%, 15%)"
        },
        {
          "key": "C",
          "text": "[15%, 20%)"
        },
        {
          "key": "D",
          "text": "[20%, 25%)"
        }
      ],
      "answer": "B",
      "correct_cnt": 5,
      "total_models": 22
    }
  ],
  "radarAxes": [
    {
      "key": "BRI",
      "name": "Binary Relationship Identification",
      "tier": "Basic",
      "min": 50,
      "max": 100,
      "ticks": [
        60,
        70,
        80,
        90,
        100
      ]
    },
    {
      "key": "OI",
      "name": "Occlusion Identification",
      "tier": "Basic",
      "min": 50,
      "max": 100,
      "ticks": [
        60,
        70,
        80,
        90,
        100
      ]
    },
    {
      "key": "GD",
      "name": "Gestalt Description",
      "tier": "Advanced",
      "min": 25,
      "max": 100,
      "ticks": [
        40,
        55,
        70,
        85,
        100
      ]
    },
    {
      "key": "GR",
      "name": "Gestalt Reasoning",
      "tier": "Advanced",
      "min": 0,
      "max": 100,
      "ticks": [
        20,
        40,
        60,
        80,
        100
      ]
    },
    {
      "key": "ORE",
      "name": "Occlusion Rate Estimation",
      "tier": "Advanced",
      "min": 0,
      "max": 100,
      "ticks": [
        20,
        40,
        60,
        80,
        100
      ]
    }
  ],
  "radarSeries": [
    {
      "id": "human",
      "label": "Human Baseline*",
      "color": "#C9553D",
      "fill": "rgba(201, 85, 61, 0.16)",
      "oscore": 89.4,
      "values": [
        97.0,
        97.2,
        90.3,
        85.3,
        77.3
      ]
    },
    {
      "id": "gemini25",
      "label": "Gemini-2.5-Pro",
      "color": "#38637D",
      "fill": "rgba(56, 99, 125, 0.16)",
      "oscore": 62.2,
      "values": [
        84.5,
        76.7,
        66.3,
        51.1,
        32.5
      ]
    }
  ],
  "leaderboard": [
    {
      "idx": null,
      "model": "GPT-6-Astra",
      "group": "proprietary",
      "groupLabel": "Proprietary",
      "bri": 96.3,
      "oi": 93.0,
      "gd": 75.1,
      "gr": 63.9,
      "ore": 61.1,
      "basic": 94.7,
      "adv": 66.7,
      "oscore": 77.9,
      "releaseQuarter": "2026 Q3"
    },
    {
      "idx": null,
      "model": "GPT-6.1-Sol",
      "group": "proprietary",
      "groupLabel": "Proprietary",
      "bri": 95.8,
      "oi": 92.0,
      "gd": 75.3,
      "gr": 63.9,
      "ore": 61.1,
      "basic": 93.9,
      "adv": 66.8,
      "oscore": 77.6,
      "releaseQuarter": "2026 Q4"
    },
    {
      "idx": null,
      "model": "Qwen3.8-Max",
      "group": "open",
      "groupLabel": "Open-Source",
      "bri": 95.5,
      "oi": 92.5,
      "gd": 72.1,
      "gr": 62.3,
      "ore": 51.1,
      "basic": 94.0,
      "adv": 61.8,
      "oscore": 74.7,
      "releaseQuarter": "2026 Q3"
    },
    {
      "idx": null,
      "model": "Claude-Opus-5.5",
      "group": "proprietary",
      "groupLabel": "Proprietary",
      "bri": 94.7,
      "oi": 91.9,
      "gd": 72.3,
      "gr": 58.7,
      "ore": 52.3,
      "basic": 93.3,
      "adv": 61.1,
      "oscore": 74.0,
      "releaseQuarter": "2026 Q2"
    },
    {
      "idx": null,
      "model": "Gemini-3.8-Flash",
      "group": "proprietary",
      "groupLabel": "Proprietary",
      "bri": 90.6,
      "oi": 88.5,
      "gd": 72.5,
      "gr": 61.2,
      "ore": 43.6,
      "basic": 89.6,
      "adv": 59.1,
      "oscore": 71.3,
      "releaseQuarter": "2026 Q2"
    },
    {
      "idx": null,
      "model": "GPT-5.6-Sol",
      "group": "proprietary",
      "groupLabel": "Proprietary",
      "bri": 88.3,
      "oi": 81.8,
      "gd": 71.8,
      "gr": 60.9,
      "ore": 52.9,
      "basic": 85.0,
      "adv": 61.9,
      "oscore": 71.1,
      "releaseQuarter": "2026 Q2"
    },
    {
      "idx": null,
      "model": "Gemini-4-Argon",
      "group": "proprietary",
      "groupLabel": "Proprietary",
      "bri": 96.6,
      "oi": 94.0,
      "gd": 62.2,
      "gr": 54.1,
      "ore": 45.9,
      "basic": 95.3,
      "adv": 54.1,
      "oscore": 70.5,
      "releaseQuarter": "2026 Q4",
      "altEval": {
        "pillLabel": "w/o \"N\"",
        "rowLabel": "w/o \"N\" refusal clause",
        "bri": 96.5,
        "oi": 94.3,
        "gd": 81.4,
        "gr": 65.6,
        "ore": 47.5,
        "basic": 95.4,
        "adv": 64.8,
        "oscore": 77.1,
        "note": "Under the unified official prompt, Gemini-4-Argon is notably conservative and abstains with \"N\" on 7.9% of all questions (26.1% of GD and 20.5% of GR), compared with <1% for most evaluated models. Removing the \"If the correct option cannot be selected, ANSWER should be N.\" clause eliminates abstentions and raises GD (+19.2), GR (+11.5), ORE (+1.6), and O-Score (+6.5, to 77.1)."
      }
    },
    {
      "idx": null,
      "model": "GPT-5.5",
      "group": "proprietary",
      "groupLabel": "Proprietary",
      "bri": 89.0,
      "oi": 86.4,
      "gd": 68.8,
      "gr": 57.4,
      "ore": 43.2,
      "basic": 87.7,
      "adv": 56.5,
      "oscore": 69.0,
      "releaseQuarter": "2025 Q4"
    },
    {
      "idx": null,
      "model": "Kimi-K3",
      "group": "open",
      "groupLabel": "Open-Source",
      "bri": 90.9,
      "oi": 82.6,
      "gd": 69.1,
      "gr": 58.5,
      "ore": 42.1,
      "basic": 86.7,
      "adv": 56.6,
      "oscore": 68.6,
      "releaseQuarter": "2026 Q4"
    },
    {
      "idx": null,
      "model": "Gemini-3.1-Pro-preview",
      "group": "proprietary",
      "groupLabel": "Proprietary",
      "bri": 90.8,
      "oi": 84.2,
      "gd": 73.1,
      "gr": 57.4,
      "ore": 36.8,
      "basic": 87.5,
      "adv": 55.7,
      "oscore": 68.5,
      "releaseQuarter": "2026 Q1"
    },
    {
      "idx": null,
      "model": "Claude-Opus-5",
      "group": "proprietary",
      "groupLabel": "Proprietary",
      "bri": 90.8,
      "oi": 86.1,
      "gd": 70.5,
      "gr": 53.3,
      "ore": 41.8,
      "basic": 88.5,
      "adv": 55.2,
      "oscore": 68.5,
      "releaseQuarter": "2026 Q1"
    },
    {
      "idx": null,
      "model": "Hy4",
      "group": "open",
      "groupLabel": "Open-Source",
      "bri": 91.5,
      "oi": 88.8,
      "gd": 67.2,
      "gr": 56.6,
      "ore": 28.8,
      "basic": 90.1,
      "adv": 50.8,
      "oscore": 66.6,
      "releaseQuarter": "2026 Q4"
    },
    {
      "idx": null,
      "model": "Claude-Opus-4.8",
      "group": "proprietary",
      "groupLabel": "Proprietary",
      "bri": 85.9,
      "oi": 78.5,
      "gd": 68.9,
      "gr": 53.0,
      "ore": 40.0,
      "basic": 82.2,
      "adv": 54.0,
      "oscore": 65.3,
      "releaseQuarter": "2025 Q4"
    },
    {
      "idx": null,
      "model": "Qwen3.8-27B",
      "group": "open",
      "groupLabel": "Open-Source",
      "bri": 92.5,
      "oi": 86.2,
      "gd": 64.6,
      "gr": 46.2,
      "ore": 31.8,
      "basic": 89.3,
      "adv": 47.5,
      "oscore": 64.2,
      "releaseQuarter": "2026 Q3"
    },
    {
      "idx": 22,
      "model": "Gemini-2.5-Pro",
      "group": "proprietary",
      "groupLabel": "Proprietary",
      "bri": 84.5,
      "oi": 76.7,
      "gd": 66.3,
      "gr": 51.1,
      "ore": 32.5,
      "basic": 80.6,
      "adv": 50.0,
      "oscore": 62.2,
      "releaseQuarter": "2025 Q1"
    },
    {
      "idx": null,
      "model": "DeepSeek-V4.1-Flash",
      "group": "open",
      "groupLabel": "Open-Source",
      "bri": 86.9,
      "oi": 78.9,
      "gd": 66.6,
      "gr": 51.1,
      "ore": 25.0,
      "basic": 82.9,
      "adv": 47.6,
      "oscore": 61.7,
      "releaseQuarter": "2026 Q4"
    },
    {
      "idx": 21,
      "model": "Gemini-2.5-Flash",
      "group": "proprietary",
      "groupLabel": "Proprietary",
      "bri": 82.1,
      "oi": 76.9,
      "gd": 59.2,
      "gr": 48.9,
      "ore": 30.9,
      "basic": 79.5,
      "adv": 46.3,
      "oscore": 59.6,
      "releaseQuarter": "2025 Q2"
    },
    {
      "idx": 20,
      "model": "GPT-4.1",
      "group": "proprietary",
      "groupLabel": "Proprietary",
      "bri": 73.1,
      "oi": 75.0,
      "gd": 51.1,
      "gr": 37.4,
      "ore": 32.1,
      "basic": 74.1,
      "adv": 40.2,
      "oscore": 53.7,
      "releaseQuarter": "2025 Q2"
    },
    {
      "idx": 19,
      "model": "GPT-4o",
      "group": "proprietary",
      "groupLabel": "Proprietary",
      "bri": 76.8,
      "oi": 72.6,
      "gd": 53.5,
      "gr": 34.2,
      "ore": 26.3,
      "basic": 74.7,
      "adv": 38.0,
      "oscore": 52.7,
      "releaseQuarter": "2024 Q2"
    },
    {
      "idx": 12,
      "model": "Molmo-72B",
      "group": "open",
      "groupLabel": "Open-Source",
      "bri": 63.2,
      "oi": 68.6,
      "gd": 54.4,
      "gr": 45.1,
      "ore": 26.8,
      "basic": 65.9,
      "adv": 42.1,
      "oscore": 51.6,
      "releaseQuarter": "2024 Q3"
    },
    {
      "idx": 18,
      "model": "Claude-4-Opus",
      "group": "proprietary",
      "groupLabel": "Proprietary",
      "bri": 72.2,
      "oi": 51.4,
      "gd": 60.1,
      "gr": 41.8,
      "ore": 30.4,
      "basic": 61.8,
      "adv": 44.1,
      "oscore": 51.2,
      "releaseQuarter": "2025 Q2"
    },
    {
      "idx": 9,
      "model": "InternVL3-38B",
      "group": "open",
      "groupLabel": "Open-Source",
      "bri": 73.2,
      "oi": 53.4,
      "gd": 59.3,
      "gr": 41.5,
      "ore": 28.4,
      "basic": 63.3,
      "adv": 43.1,
      "oscore": 51.2,
      "releaseQuarter": "2025 Q2"
    },
    {
      "idx": 11,
      "model": "InternVL3-78B",
      "group": "open",
      "groupLabel": "Open-Source",
      "bri": 70.7,
      "oi": 55.8,
      "gd": 58.7,
      "gr": 40.4,
      "ore": 29.3,
      "basic": 63.3,
      "adv": 42.8,
      "oscore": 51.0,
      "releaseQuarter": "2025 Q2"
    },
    {
      "idx": 17,
      "model": "Claude-4-Sonnet",
      "group": "proprietary",
      "groupLabel": "Proprietary",
      "bri": 73.4,
      "oi": 55.1,
      "gd": 56.2,
      "gr": 38.8,
      "ore": 27.9,
      "basic": 64.3,
      "adv": 41.0,
      "oscore": 50.3,
      "releaseQuarter": "2025 Q2"
    },
    {
      "idx": 16,
      "model": "Gemini-2.0-Flash",
      "group": "proprietary",
      "groupLabel": "Proprietary",
      "bri": 52.5,
      "oi": 70.9,
      "gd": 53.3,
      "gr": 38.5,
      "ore": 30.9,
      "basic": 61.7,
      "adv": 40.9,
      "oscore": 49.2,
      "releaseQuarter": "2025 Q1"
    },
    {
      "idx": 15,
      "model": "Doubao-Seed-1.6",
      "group": "proprietary",
      "groupLabel": "Proprietary",
      "bri": 73.1,
      "oi": 57.0,
      "gd": 52.4,
      "gr": 33.9,
      "ore": 25.9,
      "basic": 65.1,
      "adv": 37.4,
      "oscore": 48.5,
      "releaseQuarter": "2025 Q2"
    },
    {
      "idx": 8,
      "model": "Qwen2.5-VL-32B",
      "group": "open",
      "groupLabel": "Open-Source",
      "bri": 71.5,
      "oi": 56.7,
      "gd": 47.5,
      "gr": 38.3,
      "ore": 27.3,
      "basic": 64.1,
      "adv": 37.7,
      "oscore": 48.3,
      "releaseQuarter": "2025 Q1"
    },
    {
      "idx": 4,
      "model": "Molmo-7B",
      "group": "open",
      "groupLabel": "Open-Source",
      "bri": 56.8,
      "oi": 64.5,
      "gd": 48.4,
      "gr": 43.7,
      "ore": 22.3,
      "basic": 60.7,
      "adv": 38.1,
      "oscore": 47.1,
      "releaseQuarter": "2024 Q3"
    },
    {
      "idx": 10,
      "model": "Qwen2.5-VL-72B",
      "group": "open",
      "groupLabel": "Open-Source",
      "bri": 71.8,
      "oi": 51.6,
      "gd": 51.6,
      "gr": 36.3,
      "ore": 24.1,
      "basic": 61.7,
      "adv": 37.3,
      "oscore": 47.1,
      "releaseQuarter": "2025 Q1"
    },
    {
      "idx": 3,
      "model": "GLM-4.1V-9B",
      "group": "open",
      "groupLabel": "Open-Source",
      "bri": 68.9,
      "oi": 47.1,
      "gd": 53.0,
      "gr": 36.1,
      "ore": 25.5,
      "basic": 58.0,
      "adv": 38.2,
      "oscore": 46.1,
      "releaseQuarter": "2025 Q3"
    },
    {
      "idx": 7,
      "model": "InternVL3-14B",
      "group": "open",
      "groupLabel": "Open-Source",
      "bri": 66.7,
      "oi": 46.0,
      "gd": 54.3,
      "gr": 35.3,
      "ore": 27.5,
      "basic": 56.4,
      "adv": 39.0,
      "oscore": 46.0,
      "releaseQuarter": "2025 Q2"
    },
    {
      "idx": 14,
      "model": "Claude-3.7-Sonnet",
      "group": "proprietary",
      "groupLabel": "Proprietary",
      "bri": 67.0,
      "oi": 52.6,
      "gd": 51.3,
      "gr": 30.1,
      "ore": 28.8,
      "basic": 59.8,
      "adv": 36.7,
      "oscore": 46.0,
      "releaseQuarter": "2025 Q1"
    },
    {
      "idx": 2,
      "model": "InternVL3-8B",
      "group": "open",
      "groupLabel": "Open-Source",
      "bri": 62.6,
      "oi": 49.9,
      "gd": 52.5,
      "gr": 33.9,
      "ore": 24.8,
      "basic": 56.3,
      "adv": 37.0,
      "oscore": 44.7,
      "releaseQuarter": "2025 Q2"
    },
    {
      "idx": null,
      "model": "Qwen2.5-VL-3B",
      "group": "open",
      "groupLabel": "Open-Source",
      "bri": 56.6,
      "oi": 56.8,
      "gd": 50.1,
      "gr": 30.1,
      "ore": 28.4,
      "basic": 56.7,
      "adv": 36.2,
      "oscore": 44.4,
      "releaseQuarter": "2025 Q1"
    },
    {
      "idx": 1,
      "model": "Qwen2.5-VL-7B",
      "group": "open",
      "groupLabel": "Open-Source",
      "bri": 65.3,
      "oi": 45.8,
      "gd": 46.8,
      "gr": 26.2,
      "ore": 27.5,
      "basic": 55.6,
      "adv": 33.5,
      "oscore": 42.3,
      "releaseQuarter": "2025 Q1"
    },
    {
      "idx": 13,
      "model": "Doubao-1.5V-Pro",
      "group": "proprietary",
      "groupLabel": "Proprietary",
      "bri": 73.1,
      "oi": 42.9,
      "gd": 44.7,
      "gr": 26.0,
      "ore": 17.1,
      "basic": 58.0,
      "adv": 29.3,
      "oscore": 40.8,
      "releaseQuarter": "2025 Q1"
    },
    {
      "idx": 6,
      "model": "DeepSeek-VL2-27B",
      "group": "open",
      "groupLabel": "Open-Source",
      "bri": 57.9,
      "oi": 38.5,
      "gd": 40.6,
      "gr": 31.4,
      "ore": 32.0,
      "basic": 48.2,
      "adv": 34.7,
      "oscore": 40.1,
      "releaseQuarter": "2024 Q4"
    },
    {
      "idx": 5,
      "model": "DeepSeek-VL2-16B",
      "group": "open",
      "groupLabel": "Open-Source",
      "bri": 46.0,
      "oi": 42.1,
      "gd": 39.6,
      "gr": 19.4,
      "ore": 18.0,
      "basic": 44.1,
      "adv": 25.7,
      "oscore": 33.0,
      "releaseQuarter": "2024 Q4"
    }
  ],
  "humanBaseline": {
    "label": "Human Baseline*",
    "bri": 97.0,
    "oi": 97.2,
    "gd": 90.3,
    "gr": 85.3,
    "ore": 77.3,
    "basic": 97.1,
    "adv": 84.3,
    "oscore": 89.4
  },
  "releaseQuarters": [
    "2024 Q2",
    "2024 Q3",
    "2024 Q4",
    "2025 Q1",
    "2025 Q2",
    "2025 Q3",
    "2025 Q4",
    "2026 Q1",
    "2026 Q2",
    "2026 Q3",
    "2026 Q4"
  ]
};
