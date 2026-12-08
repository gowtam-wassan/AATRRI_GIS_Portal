/**
 * Local Vector (GeoJSON) and Raster (QML/VAT-styled PNG overlay + COG) catalog, styles, and legend definitions.
 */

export const LOCAL_CATEGORIES = [
  "Administrative Boundaries",
  "Land Cover & Degradation",
  "Soil Properties",
  "Hydrology & Water",
  "Hydrogeology & Geology"
];

export const LOCAL_LAYERS = [
  {
    "id": "aatrri_villages",
    "name": "AATRRI Village Boundaries",
    "category": "Administrative Boundaries",
    "type": "vector",
    "geometryType": "polygon",
    "url": "data/AATRRI_Village.geojson",
    "description": "Village administrative boundaries with census, water infrastructure, and land-use attributes.",
    "default_visible": true,
    "opacity": 0.95,
    "crs": "EPSG:4326",
    "labelField": "village",
    "style": {
      "mode": "categorized",
      "noFill": true,
      "property": "state_name",
      "categories": [
        {
          "value": "Jharkhand",
          "label": "Jharkhand",
          "color": "#3b82f6"
        },
        {
          "value": "Maharashtra",
          "label": "Maharashtra",
          "color": "#f59e0b"
        },
        {
          "value": "Telangana",
          "label": "Telangana",
          "color": "#22c55e"
        }
      ],
      "defaultColor": "#38bdf8",
      "outlineColor": "#ffffff",
      "outlineWidth": 2.5
    },
    "legend": {
      "items": [
        {
          "label": "Jharkhand Villages",
          "color": "#2563eb",
          "stroke": "#ffffff"
        },
        {
          "label": "Maharashtra Villages",
          "color": "#d97706",
          "stroke": "#ffffff"
        },
        {
          "label": "Telangana Villages",
          "color": "#16a34a",
          "stroke": "#ffffff"
        }
      ]
    }
  },
  {
    "id": "aatrri_village_locations",
    "name": "AATRRI Village Locations",
    "category": "Administrative Boundaries",
    "type": "vector",
    "geometryType": "point",
    "url": "data/AATRRI_Village_Locations.geojson",
    "description": "Point locations of AATRRI project villages and clusters.",
    "default_visible": false,
    "opacity": 0.9,
    "crs": "EPSG:4326",
    "labelField": "Name of the Village",
    "style": {
      "mode": "single",
      "color": "#ef4444",
      "radius": 6,
      "strokeColor": "#ffffff",
      "strokeWidth": 1.5
    },
    "legend": {
      "items": [
        {
          "label": "Village Location Point",
          "color": "#ef4444",
          "stroke": "#ffffff"
        }
      ]
    }
  },
  {
    "id": "drainage_network",
    "name": "Drainage Network",
    "category": "Hydrology & Water",
    "type": "vector",
    "geometryType": "line",
    "url": "data/Vector/Drainage_Network.geojson",
    "description": "Stream and drainage network classified by Strahler stream order.",
    "default_visible": false,
    "opacity": 0.9,
    "crs": "EPSG:4326",
    "style": {
      "mode": "categorized",
      "property": "strahler",
      "categories": [
        {
          "value": 1,
          "label": "Order 1 (Headwater)",
          "color": "#7dd3fc"
        },
        {
          "value": 2,
          "label": "Order 2",
          "color": "#38bdf8"
        },
        {
          "value": 3,
          "label": "Order 3",
          "color": "#0284c7"
        },
        {
          "value": 4,
          "label": "Order 4",
          "color": "#1d4ed8"
        },
        {
          "value": 5,
          "label": "Order 5+",
          "color": "#1e3a8a"
        }
      ],
      "defaultColor": "#38bdf8",
      "lineWidthProperty": "strahler"
    },
    "legend": {
      "items": [
        {
          "label": "Strahler Order 1",
          "color": "#7dd3fc"
        },
        {
          "label": "Strahler Order 2",
          "color": "#38bdf8"
        },
        {
          "label": "Strahler Order 3",
          "color": "#0284c7"
        },
        {
          "label": "Strahler Order 4",
          "color": "#1d4ed8"
        },
        {
          "label": "Strahler Order 5+",
          "color": "#1e3a8a"
        }
      ]
    }
  },
  {
    "id": "waterbodies",
    "name": "Waterbodies",
    "category": "Hydrology & Water",
    "type": "vector",
    "geometryType": "polygon",
    "url": "data/Vector/waterbodies.geojson",
    "description": "Surface waterbodies, tanks, ponds, and reservoirs.",
    "default_visible": false,
    "opacity": 0.75,
    "crs": "EPSG:4326",
    "style": {
      "mode": "single",
      "color": "#0284c7",
      "outlineColor": "#0369a1",
      "outlineWidth": 1
    },
    "legend": {
      "items": [
        {
          "label": "Surface Waterbody",
          "color": "#0284c7",
          "stroke": "#0369a1"
        }
      ]
    }
  },
  {
    "id": "watersheds",
    "name": "Micro-Watersheds",
    "category": "Hydrology & Water",
    "type": "vector",
    "geometryType": "polygon",
    "url": "data/Vector/Watersheds.geojson",
    "description": "Delineated micro-watershed boundaries.",
    "default_visible": false,
    "opacity": 0.35,
    "crs": "EPSG:4326",
    "style": {
      "mode": "single",
      "color": "#fb9a99",
      "outlineColor": "#b91c1c",
      "outlineWidth": 1.2
    },
    "legend": {
      "items": [
        {
          "label": "Micro-Watershed",
          "color": "#fb9a99",
          "stroke": "#b91c1c"
        }
      ]
    }
  },
  {
    "id": "gwr",
    "name": "Groundwater Resources (GWR)",
    "category": "Hydrogeology & Geology",
    "type": "vector",
    "geometryType": "polygon",
    "url": "data/Vector/GWR.geojson",
    "description": "Groundwater assessment units classified by stage of extraction (GWR_AU_2020_Class).",
    "default_visible": false,
    "opacity": 0.55,
    "crs": "EPSG:4326",
    "style": {
      "mode": "categorized",
      "property": "CLASS",
      "categories": [
        {
          "value": "Critical",
          "label": "Critical",
          "color": "#d5b43c"
        },
        {
          "value": "Safe",
          "label": "Safe",
          "color": "#bfd866"
        },
        {
          "value": "Semi-Critical",
          "label": "Semi-Critical",
          "color": "#572cf0"
        }
      ],
      "defaultColor": "#94a3b8",
      "outlineColor": "#1e293b",
      "outlineWidth": 1
    },
    "legend": {
      "items": [
        {
          "label": "Critical",
          "color": "#d5b43c",
          "stroke": "#1e293b"
        },
        {
          "label": "Safe",
          "color": "#bfd866",
          "stroke": "#1e293b"
        },
        {
          "label": "Semi-Critical",
          "color": "#572cf0",
          "stroke": "#1e293b"
        }
      ]
    }
  },
  {
    "id": "major_aquifers",
    "name": "Major Aquifers",
    "category": "Hydrogeology & Geology",
    "type": "vector",
    "geometryType": "polygon",
    "url": "data/Vector/Major_Aquifers.geojson",
    "description": "Major hydrogeological aquifer systems.",
    "default_visible": false,
    "opacity": 0.55,
    "crs": "EPSG:4326",
    "style": {
      "mode": "categorized",
      "property": "aquifer",
      "categories": [
        {
          "value": "Alluvium",
          "label": "Alluvium",
          "color": "#f3a6b2"
        },
        {
          "value": "Basalt",
          "label": "Basalt",
          "color": "#c17bea"
        },
        {
          "value": "Basement Gneissic Complex",
          "label": "Basement Gneissic Complex",
          "color": "#256ce6"
        },
        {
          "value": "Gneiss",
          "label": "Gneiss",
          "color": "#e87563"
        },
        {
          "value": "Granite",
          "label": "Granite",
          "color": "#e03fcb"
        },
        {
          "value": "Intrusive",
          "label": "Intrusive",
          "color": "#e8226a"
        },
        {
          "value": "Laterite",
          "label": "Laterite",
          "color": "#86e0ee"
        },
        {
          "value": "Limestone",
          "label": "Limestone",
          "color": "#76dc3b"
        },
        {
          "value": "Quartzite",
          "label": "Quartzite",
          "color": "#de9a1c"
        },
        {
          "value": "Sandstone",
          "label": "Sandstone",
          "color": "#50d461"
        },
        {
          "value": "Schist",
          "label": "Schist",
          "color": "#d3ee26"
        }
      ],
      "defaultColor": "#94a3b8",
      "outlineColor": "#334155",
      "outlineWidth": 0.8
    },
    "legend": {
      "items": [
        {
          "label": "Alluvium",
          "color": "#f3a6b2",
          "stroke": "#334155"
        },
        {
          "label": "Basalt",
          "color": "#c17bea",
          "stroke": "#334155"
        },
        {
          "label": "Basement Gneissic Complex",
          "color": "#256ce6",
          "stroke": "#334155"
        },
        {
          "label": "Gneiss",
          "color": "#e87563",
          "stroke": "#334155"
        },
        {
          "label": "Granite",
          "color": "#e03fcb",
          "stroke": "#334155"
        },
        {
          "label": "Intrusive",
          "color": "#e8226a",
          "stroke": "#334155"
        },
        {
          "label": "Laterite",
          "color": "#86e0ee",
          "stroke": "#334155"
        },
        {
          "label": "Limestone",
          "color": "#76dc3b",
          "stroke": "#334155"
        },
        {
          "label": "Quartzite",
          "color": "#de9a1c",
          "stroke": "#334155"
        },
        {
          "label": "Sandstone",
          "color": "#50d461",
          "stroke": "#334155"
        },
        {
          "label": "Schist",
          "color": "#d3ee26",
          "stroke": "#334155"
        }
      ]
    }
  },
  {
    "id": "lithology",
    "name": "Lithology",
    "category": "Hydrogeology & Geology",
    "type": "vector",
    "geometryType": "polygon",
    "url": "data/Vector/Lithology.geojson",
    "description": "Geological lithological formations.",
    "default_visible": false,
    "opacity": 0.55,
    "crs": "EPSG:4326",
    "style": {
      "mode": "categorized",
      "property": "lithologic",
      "categories": [
        {
          "value": "ALKALI FELDSPAR GRANITE",
          "label": "ALKALI FELDSPAR GRANITE",
          "color": "#987db7"
        },
        {
          "value": "ALLUVIUM",
          "label": "ALLUVIUM",
          "color": "#11cece"
        },
        {
          "value": "AMPHIBOLITE",
          "label": "AMPHIBOLITE",
          "color": "#d63761"
        },
        {
          "value": "ARKASANI GRANOPHYRE",
          "label": "ARKASANI GRANOPHYRE",
          "color": "#dd110e"
        },
        {
          "value": "BASALT",
          "label": "BASALT",
          "color": "#c7cb72"
        },
        {
          "value": "BASIC VOLCANICS WITH PSAMMO-PELITE",
          "label": "BASIC VOLCANICS WITH PSAMMO-PELITE",
          "color": "#16cc44"
        },
        {
          "value": "CALC GNEISS",
          "label": "CALC GNEISS",
          "color": "#e880df"
        },
        {
          "value": "CARBONACEOUS PHYLLITE",
          "label": "CARBONACEOUS PHYLLITE",
          "color": "#51cfee"
        },
        {
          "value": "CHLORITE SERICITE SCHIST AND SHALE",
          "label": "CHLORITE SERICITE SCHIST AND SHALE",
          "color": "#d0515b"
        },
        {
          "value": "CHLORITE-SERICITE SCHIST, MICA SCHIST",
          "label": "CHLORITE-SERICITE SCHIST, MICA SCHIST",
          "color": "#25d273"
        },
        {
          "value": "COARSE TUFF",
          "label": "COARSE TUFF",
          "color": "#e92142"
        },
        {
          "value": "DOLERITE",
          "label": "DOLERITE",
          "color": "#de4faa"
        },
        {
          "value": "EPIDIORITE, HORNBLENDE SCHIST",
          "label": "EPIDIORITE, HORNBLENDE SCHIST",
          "color": "#a4ce4a"
        },
        {
          "value": "FELDSPATHIC SANDSTONE",
          "label": "FELDSPATHIC SANDSTONE",
          "color": "#20ea67"
        },
        {
          "value": "FERRUGINOUS SANDSTONE",
          "label": "FERRUGINOUS SANDSTONE",
          "color": "#c4dc26"
        },
        {
          "value": "FINE GRAINED SANDSTONE",
          "label": "FINE GRAINED SANDSTONE",
          "color": "#af73e6"
        },
        {
          "value": "FOLIATED GRANITE",
          "label": "FOLIATED GRANITE",
          "color": "#ee4dc3"
        },
        {
          "value": "GABBRO-ANORTHOSITE",
          "label": "GABBRO-ANORTHOSITE",
          "color": "#cf70d9"
        },
        {
          "value": "GNEISS/MIGMATITE",
          "label": "GNEISS/MIGMATITE",
          "color": "#39e5b7"
        },
        {
          "value": "GONDITE/MANGANESE ORE",
          "label": "GONDITE/MANGANESE ORE",
          "color": "#30e3a1"
        },
        {
          "value": "GRANITE",
          "label": "GRANITE",
          "color": "#75d3cb"
        },
        {
          "value": "GRANITE / GRANITE GNEISS",
          "label": "GRANITE / GRANITE GNEISS",
          "color": "#cf9f3f"
        },
        {
          "value": "GRANITE GNEISS/MIGMATITE",
          "label": "GRANITE GNEISS/MIGMATITE",
          "color": "#4987d8"
        },
        {
          "value": "GRAVEL BEDS",
          "label": "GRAVEL BEDS",
          "color": "#d7973e"
        },
        {
          "value": "GREY BIOTITE GRANITE",
          "label": "GREY BIOTITE GRANITE",
          "color": "#7330d1"
        },
        {
          "value": "GREY HORNBLENDE BIOTITE GNEISS",
          "label": "GREY HORNBLENDE BIOTITE GNEISS",
          "color": "#d1c060"
        },
        {
          "value": "HEMATITE,MAGNETITE QUARTZITE",
          "label": "HEMATITE,MAGNETITE QUARTZITE",
          "color": "#dd7447"
        },
        {
          "value": "HORNBLENDE BIOTITE GRANITE GNEISS",
          "label": "HORNBLENDE BIOTITE GRANITE GNEISS",
          "color": "#651ff0"
        },
        {
          "value": "HORNBLENDE SCHIST AND EPIDIORITE",
          "label": "HORNBLENDE SCHIST AND EPIDIORITE",
          "color": "#84f03b"
        },
        {
          "value": "INFRATRAPPEAN",
          "label": "INFRATRAPPEAN",
          "color": "#16d435"
        },
        {
          "value": "INTERTRAPPEAN",
          "label": "INTERTRAPPEAN",
          "color": "#d880c9"
        },
        {
          "value": "LATERITE",
          "label": "LATERITE",
          "color": "#dc8048"
        },
        {
          "value": "LIMESTONE",
          "label": "LIMESTONE",
          "color": "#c16bd6"
        },
        {
          "value": "MARBLE",
          "label": "MARBLE",
          "color": "#be6de1"
        },
        {
          "value": "META BASALT",
          "label": "META BASALT",
          "color": "#df6e98"
        },
        {
          "value": "METABASIC ROCKS,HORNBLENDE SCHIST",
          "label": "METABASIC ROCKS,HORNBLENDE SCHIST",
          "color": "#f0d066"
        },
        {
          "value": "MICA SCHIST WITH HORNBLENDE SCHIST",
          "label": "MICA SCHIST WITH HORNBLENDE SCHIST",
          "color": "#ec4f28"
        },
        {
          "value": "MIGMATITE GNEISS",
          "label": "MIGMATITE GNEISS",
          "color": "#7564d2"
        },
        {
          "value": "MUSCOVITE SCHIST",
          "label": "MUSCOVITE SCHIST",
          "color": "#7d77ed"
        },
        {
          "value": "NEWER DOLERITE",
          "label": "NEWER DOLERITE",
          "color": "#4415db"
        },
        {
          "value": "PEGMATITE",
          "label": "PEGMATITE",
          "color": "#6794ed"
        },
        {
          "value": "PHYLLITE AND MICA SCHISTS",
          "label": "PHYLLITE AND MICA SCHISTS",
          "color": "#6ec0e0"
        },
        {
          "value": "PHYLLITE/CARBON PHYLLITE/MICA SCHIST",
          "label": "PHYLLITE/CARBON PHYLLITE/MICA SCHIST",
          "color": "#ca1dcd"
        },
        {
          "value": "PORPHYRITIC GRANITE",
          "label": "PORPHYRITIC GRANITE",
          "color": "#2bd2e5"
        },
        {
          "value": "PYROXENITE",
          "label": "PYROXENITE",
          "color": "#cac560"
        },
        {
          "value": "QUARTZ MICA SCHIST",
          "label": "QUARTZ MICA SCHIST",
          "color": "#41e812"
        },
        {
          "value": "QUARTZ VEIN/REEF",
          "label": "QUARTZ VEIN/REEF",
          "color": "#d18946"
        },
        {
          "value": "QUARTZITE",
          "label": "QUARTZITE",
          "color": "#59e01f"
        },
        {
          "value": "QUARTZITE,CHERTY QUARTZITE",
          "label": "QUARTZITE,CHERTY QUARTZITE",
          "color": "#28a2ee"
        },
        {
          "value": "QUARTZITE,QUARTZ SCHIST",
          "label": "QUARTZITE,QUARTZ SCHIST",
          "color": "#c9ed55"
        },
        {
          "value": "SAND, SILT AND CLAY",
          "label": "SAND, SILT AND CLAY",
          "color": "#404ade"
        },
        {
          "value": "SAND, SILT, CLAY , CALCAREOUS CONCRETIONS",
          "label": "SAND, SILT, CLAY , CALCAREOUS CONCRETIONS",
          "color": "#4d6cca"
        },
        {
          "value": "SANDSTONE",
          "label": "SANDSTONE",
          "color": "#a446de"
        },
        {
          "value": "SANDSTONE WITH COAL",
          "label": "SANDSTONE WITH COAL",
          "color": "#de412f"
        },
        {
          "value": "SANDSTONE, CONGLOMERATE",
          "label": "SANDSTONE, CONGLOMERATE",
          "color": "#35c9ae"
        },
        {
          "value": "SHALE",
          "label": "SHALE",
          "color": "#84dc31"
        },
        {
          "value": "SLATE AND PHYLLITE",
          "label": "SLATE AND PHYLLITE",
          "color": "#d62776"
        },
        {
          "value": "SLATE, PHYLLITE, MICA SCHIST",
          "label": "SLATE, PHYLLITE, MICA SCHIST",
          "color": "#17ce14"
        },
        {
          "value": "SODA GRANITE",
          "label": "SODA GRANITE",
          "color": "#388ed9"
        },
        {
          "value": "TALC-CHLORITE SCHIST",
          "label": "TALC-CHLORITE SCHIST",
          "color": "#d45099"
        },
        {
          "value": "TUFFACEOUS ROCKS",
          "label": "TUFFACEOUS ROCKS",
          "color": "#6c7ee2"
        },
        {
          "value": "ULTRABASIC AND ULTRAMAFIC ROCKS",
          "label": "ULTRABASIC AND ULTRAMAFIC ROCKS",
          "color": "#84da79"
        },
        {
          "value": "YELLOWISH BROWN FINE SAND, SILT, CLAY",
          "label": "YELLOWISH BROWN FINE SAND, SILT, CLAY",
          "color": "#0dca1a"
        }
      ],
      "defaultColor": "#94a3b8",
      "outlineColor": "#475569",
      "outlineWidth": 0.5
    },
    "legend": {
      "items": [
        {
          "label": "ALKALI FELDSPAR GRANITE",
          "color": "#987db7",
          "stroke": "#475569"
        },
        {
          "label": "ALLUVIUM",
          "color": "#11cece",
          "stroke": "#475569"
        },
        {
          "label": "AMPHIBOLITE",
          "color": "#d63761",
          "stroke": "#475569"
        },
        {
          "label": "ARKASANI GRANOPHYRE",
          "color": "#dd110e",
          "stroke": "#475569"
        },
        {
          "label": "BASALT",
          "color": "#c7cb72",
          "stroke": "#475569"
        },
        {
          "label": "BASIC VOLCANICS WITH PSAMMO-PELITE",
          "color": "#16cc44",
          "stroke": "#475569"
        },
        {
          "label": "CALC GNEISS",
          "color": "#e880df",
          "stroke": "#475569"
        },
        {
          "label": "CARBONACEOUS PHYLLITE",
          "color": "#51cfee",
          "stroke": "#475569"
        },
        {
          "label": "CHLORITE SERICITE SCHIST AND SHALE",
          "color": "#d0515b",
          "stroke": "#475569"
        },
        {
          "label": "CHLORITE-SERICITE SCHIST, MICA SCHIST",
          "color": "#25d273",
          "stroke": "#475569"
        },
        {
          "label": "COARSE TUFF",
          "color": "#e92142",
          "stroke": "#475569"
        },
        {
          "label": "DOLERITE",
          "color": "#de4faa",
          "stroke": "#475569"
        },
        {
          "label": "EPIDIORITE, HORNBLENDE SCHIST",
          "color": "#a4ce4a",
          "stroke": "#475569"
        },
        {
          "label": "FELDSPATHIC SANDSTONE",
          "color": "#20ea67",
          "stroke": "#475569"
        },
        {
          "label": "FERRUGINOUS SANDSTONE",
          "color": "#c4dc26",
          "stroke": "#475569"
        },
        {
          "label": "FINE GRAINED SANDSTONE",
          "color": "#af73e6",
          "stroke": "#475569"
        },
        {
          "label": "FOLIATED GRANITE",
          "color": "#ee4dc3",
          "stroke": "#475569"
        },
        {
          "label": "GABBRO-ANORTHOSITE",
          "color": "#cf70d9",
          "stroke": "#475569"
        },
        {
          "label": "GNEISS/MIGMATITE",
          "color": "#39e5b7",
          "stroke": "#475569"
        },
        {
          "label": "GONDITE/MANGANESE ORE",
          "color": "#30e3a1",
          "stroke": "#475569"
        },
        {
          "label": "GRANITE",
          "color": "#75d3cb",
          "stroke": "#475569"
        },
        {
          "label": "GRANITE / GRANITE GNEISS",
          "color": "#cf9f3f",
          "stroke": "#475569"
        },
        {
          "label": "GRANITE GNEISS/MIGMATITE",
          "color": "#4987d8",
          "stroke": "#475569"
        },
        {
          "label": "GRAVEL BEDS",
          "color": "#d7973e",
          "stroke": "#475569"
        },
        {
          "label": "GREY BIOTITE GRANITE",
          "color": "#7330d1",
          "stroke": "#475569"
        },
        {
          "label": "GREY HORNBLENDE BIOTITE GNEISS",
          "color": "#d1c060",
          "stroke": "#475569"
        },
        {
          "label": "HEMATITE,MAGNETITE QUARTZITE",
          "color": "#dd7447",
          "stroke": "#475569"
        },
        {
          "label": "HORNBLENDE BIOTITE GRANITE GNEISS",
          "color": "#651ff0",
          "stroke": "#475569"
        },
        {
          "label": "HORNBLENDE SCHIST AND EPIDIORITE",
          "color": "#84f03b",
          "stroke": "#475569"
        },
        {
          "label": "INFRATRAPPEAN",
          "color": "#16d435",
          "stroke": "#475569"
        },
        {
          "label": "INTERTRAPPEAN",
          "color": "#d880c9",
          "stroke": "#475569"
        },
        {
          "label": "LATERITE",
          "color": "#dc8048",
          "stroke": "#475569"
        },
        {
          "label": "LIMESTONE",
          "color": "#c16bd6",
          "stroke": "#475569"
        },
        {
          "label": "MARBLE",
          "color": "#be6de1",
          "stroke": "#475569"
        },
        {
          "label": "META BASALT",
          "color": "#df6e98",
          "stroke": "#475569"
        },
        {
          "label": "METABASIC ROCKS,HORNBLENDE SCHIST",
          "color": "#f0d066",
          "stroke": "#475569"
        },
        {
          "label": "MICA SCHIST WITH HORNBLENDE SCHIST",
          "color": "#ec4f28",
          "stroke": "#475569"
        },
        {
          "label": "MIGMATITE GNEISS",
          "color": "#7564d2",
          "stroke": "#475569"
        },
        {
          "label": "MUSCOVITE SCHIST",
          "color": "#7d77ed",
          "stroke": "#475569"
        },
        {
          "label": "NEWER DOLERITE",
          "color": "#4415db",
          "stroke": "#475569"
        },
        {
          "label": "PEGMATITE",
          "color": "#6794ed",
          "stroke": "#475569"
        },
        {
          "label": "PHYLLITE AND MICA SCHISTS",
          "color": "#6ec0e0",
          "stroke": "#475569"
        },
        {
          "label": "PHYLLITE/CARBON PHYLLITE/MICA SCHIST",
          "color": "#ca1dcd",
          "stroke": "#475569"
        },
        {
          "label": "PORPHYRITIC GRANITE",
          "color": "#2bd2e5",
          "stroke": "#475569"
        },
        {
          "label": "PYROXENITE",
          "color": "#cac560",
          "stroke": "#475569"
        },
        {
          "label": "QUARTZ MICA SCHIST",
          "color": "#41e812",
          "stroke": "#475569"
        },
        {
          "label": "QUARTZ VEIN/REEF",
          "color": "#d18946",
          "stroke": "#475569"
        },
        {
          "label": "QUARTZITE",
          "color": "#59e01f",
          "stroke": "#475569"
        },
        {
          "label": "QUARTZITE,CHERTY QUARTZITE",
          "color": "#28a2ee",
          "stroke": "#475569"
        },
        {
          "label": "QUARTZITE,QUARTZ SCHIST",
          "color": "#c9ed55",
          "stroke": "#475569"
        },
        {
          "label": "SAND, SILT AND CLAY",
          "color": "#404ade",
          "stroke": "#475569"
        },
        {
          "label": "SAND, SILT, CLAY , CALCAREOUS CONCRETIONS",
          "color": "#4d6cca",
          "stroke": "#475569"
        },
        {
          "label": "SANDSTONE",
          "color": "#a446de",
          "stroke": "#475569"
        },
        {
          "label": "SANDSTONE WITH COAL",
          "color": "#de412f",
          "stroke": "#475569"
        },
        {
          "label": "SANDSTONE, CONGLOMERATE",
          "color": "#35c9ae",
          "stroke": "#475569"
        },
        {
          "label": "SHALE",
          "color": "#84dc31",
          "stroke": "#475569"
        },
        {
          "label": "SLATE AND PHYLLITE",
          "color": "#d62776",
          "stroke": "#475569"
        },
        {
          "label": "SLATE, PHYLLITE, MICA SCHIST",
          "color": "#17ce14",
          "stroke": "#475569"
        },
        {
          "label": "SODA GRANITE",
          "color": "#388ed9",
          "stroke": "#475569"
        },
        {
          "label": "TALC-CHLORITE SCHIST",
          "color": "#d45099",
          "stroke": "#475569"
        },
        {
          "label": "TUFFACEOUS ROCKS",
          "color": "#6c7ee2",
          "stroke": "#475569"
        },
        {
          "label": "ULTRABASIC AND ULTRAMAFIC ROCKS",
          "color": "#84da79",
          "stroke": "#475569"
        },
        {
          "label": "YELLOWISH BROWN FINE SAND, SILT, CLAY",
          "color": "#0dca1a",
          "stroke": "#475569"
        }
      ]
    }
  },
  {
    "id": "lulc",
    "name": "LULC (Land Use / Land Cover)",
    "category": "Land Cover & Degradation",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/lulc.png",
    "coordinates": [
      [
        77.512576,
        22.614535
      ],
      [
        86.890406,
        22.614535
      ],
      [
        86.890406,
        17.525961
      ],
      [
        77.512576,
        17.525961
      ]
    ],
    "opacity": 0.78,
    "crs": "EPSG:4326",
    "legend": {
      "items": [
        {
          "label": "Water",
          "color": "#419bdf"
        },
        {
          "label": "Trees",
          "color": "#397d49"
        },
        {
          "label": "Grass",
          "color": "#88b053"
        },
        {
          "label": "Flooded vegetation",
          "color": "#7a87c6"
        },
        {
          "label": "Crops",
          "color": "#e49635"
        },
        {
          "label": "Shrub and scrub",
          "color": "#dfc35a"
        },
        {
          "label": "Built area",
          "color": "#c4281b"
        },
        {
          "label": "Bare ground",
          "color": "#a59b8f"
        },
        {
          "label": "Snow and ice",
          "color": "#b39fe1"
        }
      ]
    },
    "default_visible": false,
    "cogUrl": "../Raster/COG/LULC_All_SubDistricts_Merged-001.tif",
    "description": "Styled raster layer (LULC (Land Use / Land Cover)) rendered from QGIS QML / VAT attribute table (COG available)."
  },
  {
    "id": "land_degradation",
    "name": "Land Degradation",
    "category": "Land Cover & Degradation",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/land_degradation.png",
    "coordinates": [
      [
        77.512379,
        22.614793
      ],
      [
        86.890511,
        22.614793
      ],
      [
        86.890511,
        17.525909
      ],
      [
        77.512379,
        17.525909
      ]
    ],
    "opacity": 0.78,
    "crs": "EPSG:4326",
    "legend": {
      "items": [
        {
          "label": "1 (1.0)",
          "color": "#440154"
        },
        {
          "label": "31 (30.6)",
          "color": "#3d4e8a"
        },
        {
          "label": "63 (62.8)",
          "color": "#218e8d"
        },
        {
          "label": "95 (94.9)",
          "color": "#5ac864"
        },
        {
          "label": "127 (127.0)",
          "color": "#fde725"
        }
      ]
    },
    "default_visible": false,
    "cogUrl": "../Raster/COG/Land_Degradiation.tif",
    "description": "Styled raster layer (Land Degradation) rendered from QGIS QML / VAT attribute table (COG available)."
  },
  {
    "id": "soil_depth",
    "name": "Soil Depth",
    "category": "Soil Properties",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/soil_depth.png",
    "coordinates": [
      [
        77.512275,
        22.615119
      ],
      [
        86.890908,
        22.615119
      ],
      [
        86.890908,
        17.525431
      ],
      [
        77.512275,
        17.525431
      ]
    ],
    "opacity": 0.78,
    "crs": "EPSG:4326",
    "legend": {
      "items": [
        {
          "label": "5. DATA NOT AVAILABLE",
          "color": "#808080"
        },
        {
          "label": "4. Deep,Moderately deep, slightly/moderately shallow (depth>50cm)",
          "color": "#a50026"
        },
        {
          "label": "3. Shallow (25-50cm)",
          "color": "#f46d43"
        },
        {
          "label": "1. Extremely shallow (< 10cm)",
          "color": "#fee08b"
        },
        {
          "label": "2. Very shallow (10-25 cm)",
          "color": "#abd9e9"
        }
      ]
    },
    "default_visible": false,
    "cogUrl": "../Raster/COG/Soil_Depth.tif",
    "description": "Styled raster layer (Soil Depth) rendered from QGIS QML / VAT attribute table (COG available)."
  },
  {
    "id": "soil_erosion",
    "name": "Soil Erosion",
    "category": "Soil Properties",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/soil_erosion.png",
    "coordinates": [
      [
        77.512275,
        22.615119
      ],
      [
        86.890908,
        22.615119
      ],
      [
        86.890908,
        17.525431
      ],
      [
        77.512275,
        17.525431
      ]
    ],
    "opacity": 0.78,
    "crs": "EPSG:4326",
    "legend": {
      "items": [
        {
          "label": "1. None to slight, slight",
          "color": "#1a9850"
        },
        {
          "label": "2. Moderate",
          "color": "#fee08b"
        },
        {
          "label": "3. Severe",
          "color": "#f46d43"
        },
        {
          "label": "4. Very severe, gullied",
          "color": "#d73027"
        },
        {
          "label": "5. DATA NOT AVAILABLE",
          "color": "#808080"
        }
      ]
    },
    "default_visible": false,
    "cogUrl": "../Raster/COG/Soil_Erosion.tif",
    "description": "Styled raster layer (Soil Erosion) rendered from QGIS QML / VAT attribute table (COG available)."
  },
  {
    "id": "soil_productivity",
    "name": "Soil Productivity",
    "category": "Soil Properties",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/soil_productivity.png",
    "coordinates": [
      [
        77.512275,
        22.615119
      ],
      [
        86.890908,
        22.615119
      ],
      [
        86.890908,
        17.525431
      ],
      [
        77.512275,
        17.525431
      ]
    ],
    "opacity": 0.78,
    "crs": "EPSG:4326",
    "legend": {
      "items": [
        {
          "label": "1. NON PRODUCTIVE",
          "color": "#d73027"
        },
        {
          "label": "2. LOW PRODUCTIVE",
          "color": "#fc8d59"
        },
        {
          "label": "3. MODERATELY LOW PRODUCTIVE",
          "color": "#fee08b"
        },
        {
          "label": "4. MODERATELY PRODUCTIVE",
          "color": "#91cf60"
        },
        {
          "label": "5. HIGHLY PRODUCTIVE",
          "color": "#1a9850"
        },
        {
          "label": "6. DATA NOT AVAILABLE",
          "color": "#808080"
        }
      ]
    },
    "default_visible": false,
    "cogUrl": "../Raster/COG/Soil_Productivity.tif",
    "description": "Styled raster layer (Soil Productivity) rendered from QGIS QML / VAT attribute table (COG available)."
  },
  {
    "id": "soil_slope",
    "name": "Soil Slope",
    "category": "Soil Properties",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/soil_slope.png",
    "coordinates": [
      [
        77.512275,
        22.615119
      ],
      [
        86.890908,
        22.615119
      ],
      [
        86.890908,
        17.525431
      ],
      [
        77.512275,
        17.525431
      ]
    ],
    "opacity": 0.78,
    "crs": "EPSG:4326",
    "legend": {
      "items": [
        {
          "label": "Data Not Available",
          "color": "#808080"
        },
        {
          "label": "Level to very gently sloping Nearly level (0–1%), very gently sloping (1–3%)",
          "color": "#1a9850"
        },
        {
          "label": "Gently sloping 3–8%",
          "color": "#91cf60"
        },
        {
          "label": "Moderately sloping 8–15%",
          "color": "#ffffbf"
        },
        {
          "label": "Steep sloping Moderately steep (15–30%), steeply sloping (above 30%)",
          "color": "#fc8d59"
        }
      ]
    },
    "default_visible": false,
    "cogUrl": "../Raster/COG/Soil_Slope.tif",
    "description": "Styled raster layer (Soil Slope) rendered from QGIS QML / VAT attribute table (COG available)."
  },
  {
    "id": "soil_texture",
    "name": "Soil Texture",
    "category": "Soil Properties",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/soil_texture.png",
    "coordinates": [
      [
        77.512275,
        22.615119
      ],
      [
        86.890908,
        22.615119
      ],
      [
        86.890908,
        17.525431
      ],
      [
        77.512275,
        17.525431
      ]
    ],
    "opacity": 0.78,
    "crs": "EPSG:4326",
    "legend": {
      "items": [
        {
          "label": "Fine texture        Loamy clay, clay, sandy clay, silty clay",
          "color": "#dc1010"
        },
        {
          "label": "Medium texture     Loam, silt loam, silt, sandy loam",
          "color": "#79de13"
        },
        {
          "label": "Coarse texture        Loamy sand, sand",
          "color": "#a86ee1"
        },
        {
          "label": "Rocky and non soil  Rocky, other non-soil categories (built-up, waterbody)",
          "color": "#4defef"
        }
      ]
    },
    "default_visible": false,
    "cogUrl": "../Raster/COG/Soil_Texture.tif",
    "description": "Styled raster layer (Soil Texture) rendered from QGIS QML / VAT attribute table (COG available)."
  }
];
