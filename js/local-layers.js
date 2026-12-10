/**
 * Local Vector (GeoJSON) and Raster (QML/VAT-styled PNG overlay + COG + XYZ Tiles) catalog, styles, and legend definitions.
 */

export const LOCAL_CATEGORIES = [
  "Administrative Boundaries",
  "Land Cover & Degradation",
  "Soil Properties",
  "Hydrology & Water",
  "Hydrogeology & Geology",
  "Rainfall"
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
    "opacity": 1,
    "crs": "EPSG:4326",
    "labelField": "village",
    "style": {
      "mode": "single",
      "noFill": true,
      "color": "#ffffff",
      "outlineColor": "#ffffff",
      "outlineWidth": 3.5
    },
    "legend": {
      "items": [
        {
          "label": "Village Boundary",
          "color": "transparent",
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
    "opacity": 0.9,
    "crs": "EPSG:4326",
    "style": {
      "mode": "single",
      "noFill": true,
      "color": "#ef4444",
      "outlineColor": "#ef4444",
      "outlineWidth": 1.8
    },
    "legend": {
      "items": [
        {
          "label": "Micro-Watershed Boundary",
          "color": "transparent",
          "stroke": "#ef4444"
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
    "id": "geology",
    "name": "Geology",
    "category": "Hydrogeology & Geology",
    "type": "vector",
    "geometryType": "polygon",
    "url": "data/Vector/Geology.geojson?v=9",
    "description": "Geological formations styled from Geology.qml (index_).",
    "default_visible": false,
    "opacity": 0.55,
    "crs": "EPSG:4326",
    "style": {
      "mode": "categorized",
      "property": "index_",
      "categories": [
        {
          "value": "ACID  INTRUSIVE / GRANITE / GRANODIORITE",
          "label": "ACID  INTRUSIVE / GRANITE / GRANODIORITE",
          "color": "#d98253"
        },
        {
          "value": "AMGAON GNEISSIC COMPLEX Gp.",
          "label": "AMGAON GNEISSIC COMPLEX Gp.",
          "color": "#de3b7f"
        },
        {
          "value": "ARKASANI GRANOPHYRE",
          "label": "ARKASANI GRANOPHYRE",
          "color": "#de5168"
        },
        {
          "value": "BASIC INTRUSIVE",
          "label": "BASIC INTRUSIVE",
          "color": "#19bced"
        },
        {
          "value": "DALMA Gp.",
          "label": "DALMA Gp.",
          "color": "#d927a1"
        },
        {
          "value": "DECCAN TRAP",
          "label": "DECCAN TRAP",
          "color": "#e2cd12"
        },
        {
          "value": "DHALBHUM Fm. (GRAVEL BEDS)",
          "label": "DHALBHUM Fm. (GRAVEL BEDS)",
          "color": "#bfd159"
        },
        {
          "value": "DHANJORI  Gp.",
          "label": "DHANJORI  Gp.",
          "color": "#36d12b"
        },
        {
          "value": "GANGPUR Gp.",
          "label": "GANGPUR Gp.",
          "color": "#df14d5"
        },
        {
          "value": "GORUMAHISANI Gp.",
          "label": "GORUMAHISANI Gp.",
          "color": "#88e7b3"
        },
        {
          "value": "LOWER GONDWANA Gp.(BARREN MEASURE, KAMTHI, PALI Fm.)",
          "label": "LOWER GONDWANA Gp.(BARREN MEASURE, KAMTHI, PALI Fm.)",
          "color": "#ee7d71"
        },
        {
          "value": "PENGANGA Gp.",
          "label": "PENGANGA Gp.",
          "color": "#11ef3d"
        },
        {
          "value": "PENINSULAR GNEISSIC COMPLEX-II  (GNEISS DOMINATED)",
          "label": "PENINSULAR GNEISSIC COMPLEX-II  (GNEISS DOMINATED)",
          "color": "#72e2c2"
        },
        {
          "value": "PENINSULAR GNEISSIC COMPLEX-II (GRANITE DOMINATED)",
          "label": "PENINSULAR GNEISSIC COMPLEX-II (GRANITE DOMINATED)",
          "color": "#2e55c8"
        },
        {
          "value": "SAUSAR Gp.(MANSAR, JUNEWANI, SITASAONGI, LOHANGI , BICHUA Fm.)",
          "label": "SAUSAR Gp.(MANSAR, JUNEWANI, SITASAONGI, LOHANGI , BICHUA Fm.)",
          "color": "#6c38f0"
        },
        {
          "value": "SINGHBHUM Gp.",
          "label": "SINGHBHUM Gp.",
          "color": "#61db24"
        },
        {
          "value": "SINGHBHUM GRANITE COMPLEX Gp.",
          "label": "SINGHBHUM GRANITE COMPLEX Gp.",
          "color": "#368de4"
        },
        {
          "value": "SULLAVAI (UNCLASFD) Gp.",
          "label": "SULLAVAI (UNCLASFD) Gp.",
          "color": "#e4b769"
        },
        {
          "value": "TIRODI GNEISSIC COMPLEX Gp.",
          "label": "TIRODI GNEISSIC COMPLEX Gp.",
          "color": "#8330cc"
        },
        {
          "value": "UNDIFF.FLUVIAL / AEOLIAN / COASTA & GLACIAL  SEDIMENTS",
          "label": "UNDIFF.FLUVIAL / AEOLIAN / COASTA & GLACIAL  SEDIMENTS",
          "color": "#5fd2d0"
        },
        {
          "value": "UPPER BONAI Gp.",
          "label": "UPPER BONAI Gp.",
          "color": "#a0ee33"
        },
        {
          "value": "UPPER GONDWANA Gp. (YERRAPALLI , TERANI , SRIPERUMPUDURF, KOTA, MALERI, Fm.Etc)",
          "label": "UPPER GONDWANA Gp. (YERRAPALLI , TERANI , SRIPERUMPUDURF, KOTA, MALERI, Fm.Etc)",
          "color": "#7c7ad0"
        },
        {
          "value": "NULL",
          "label": "NULL",
          "color": "#b137d0"
        }
      ],
      "defaultColor": "#94a3b8",
      "outlineColor": "#1e293b",
      "outlineWidth": 0.8
    },
    "legend": {
      "items": [
        {
          "label": "ACID  INTRUSIVE / GRANITE / GRANODIORITE",
          "color": "#d98253",
          "stroke": "#1e293b"
        },
        {
          "label": "AMGAON GNEISSIC COMPLEX Gp.",
          "color": "#de3b7f",
          "stroke": "#1e293b"
        },
        {
          "label": "ARKASANI GRANOPHYRE",
          "color": "#de5168",
          "stroke": "#1e293b"
        },
        {
          "label": "BASIC INTRUSIVE",
          "color": "#19bced",
          "stroke": "#1e293b"
        },
        {
          "label": "DALMA Gp.",
          "color": "#d927a1",
          "stroke": "#1e293b"
        },
        {
          "label": "DECCAN TRAP",
          "color": "#e2cd12",
          "stroke": "#1e293b"
        },
        {
          "label": "DHALBHUM Fm. (GRAVEL BEDS)",
          "color": "#bfd159",
          "stroke": "#1e293b"
        },
        {
          "label": "DHANJORI  Gp.",
          "color": "#36d12b",
          "stroke": "#1e293b"
        },
        {
          "label": "GANGPUR Gp.",
          "color": "#df14d5",
          "stroke": "#1e293b"
        },
        {
          "label": "GORUMAHISANI Gp.",
          "color": "#88e7b3",
          "stroke": "#1e293b"
        },
        {
          "label": "LOWER GONDWANA Gp.(BARREN MEASURE, KAMTHI, PALI Fm.)",
          "color": "#ee7d71",
          "stroke": "#1e293b"
        },
        {
          "label": "PENGANGA Gp.",
          "color": "#11ef3d",
          "stroke": "#1e293b"
        },
        {
          "label": "PENINSULAR GNEISSIC COMPLEX-II  (GNEISS DOMINATED)",
          "color": "#72e2c2",
          "stroke": "#1e293b"
        },
        {
          "label": "PENINSULAR GNEISSIC COMPLEX-II (GRANITE DOMINATED)",
          "color": "#2e55c8",
          "stroke": "#1e293b"
        },
        {
          "label": "SAUSAR Gp.(MANSAR, JUNEWANI, SITASAONGI, LOHANGI , BICHUA Fm.)",
          "color": "#6c38f0",
          "stroke": "#1e293b"
        },
        {
          "label": "SINGHBHUM Gp.",
          "color": "#61db24",
          "stroke": "#1e293b"
        },
        {
          "label": "SINGHBHUM GRANITE COMPLEX Gp.",
          "color": "#368de4",
          "stroke": "#1e293b"
        },
        {
          "label": "SULLAVAI (UNCLASFD) Gp.",
          "color": "#e4b769",
          "stroke": "#1e293b"
        },
        {
          "label": "TIRODI GNEISSIC COMPLEX Gp.",
          "color": "#8330cc",
          "stroke": "#1e293b"
        },
        {
          "label": "UNDIFF.FLUVIAL / AEOLIAN / COASTA & GLACIAL  SEDIMENTS",
          "color": "#5fd2d0",
          "stroke": "#1e293b"
        },
        {
          "label": "UPPER BONAI Gp.",
          "color": "#a0ee33",
          "stroke": "#1e293b"
        },
        {
          "label": "UPPER GONDWANA Gp. (YERRAPALLI , TERANI , SRIPERUMPUDURF, KOTA, MALERI, Fm.Etc)",
          "color": "#7c7ad0",
          "stroke": "#1e293b"
        },
        {
          "label": "NULL",
          "color": "#b137d0",
          "stroke": "#1e293b"
        }
      ]
    }
  },
  {
    "id": "geomorphology",
    "name": "Geomorphology",
    "category": "Hydrogeology & Geology",
    "type": "vector",
    "geometryType": "polygon",
    "url": "data/Vector/Geomorphology.geojson",
    "description": "Geomorphological landforms styled from Geomorphology_AATRRI.qml.",
    "default_visible": false,
    "opacity": 0.55,
    "crs": "EPSG:4326",
    "style": {
      "mode": "categorized",
      "property": "descriptio",
      "categories": [
        {
          "value": "Active Flood Plain",
          "label": "Active Flood Plain",
          "color": "#a869d7"
        },
        {
          "value": "Active Quarry",
          "label": "Active Quarry",
          "color": "#c6d059"
        },
        {
          "value": "Anthropogenic unclassified terrain",
          "label": "Anthropogenic unclassified terrain",
          "color": "#ea8c3e"
        },
        {
          "value": "Dam and Reservoir",
          "label": "Dam and Reservoir",
          "color": "#30e534"
        },
        {
          "value": "Low Dissected Denudational Hills and Valleys",
          "label": "Low Dissected Denudational Hills and Valleys",
          "color": "#e4bd3e"
        },
        {
          "value": "Low Dissected Structural Hills and Valleys",
          "label": "Low Dissected Structural Hills and Valleys",
          "color": "#77d2d0"
        },
        {
          "value": "Low Dissected Structural Lower Plateau",
          "label": "Low Dissected Structural Lower Plateau",
          "color": "#1a5dc8"
        },
        {
          "value": "Moderately Dissected Denudational Hills and Valleys",
          "label": "Moderately Dissected Denudational Hills and Valleys",
          "color": "#d45b71"
        },
        {
          "value": "Moderately Dissected Denudational Lower Plateau",
          "label": "Moderately Dissected Denudational Lower Plateau",
          "color": "#7b59e4"
        },
        {
          "value": "Moderately Dissected Structural Hills and Valleys",
          "label": "Moderately Dissected Structural Hills and Valleys",
          "color": "#3e4af0"
        },
        {
          "value": "Moderately Dissected Structural Lower Plateau",
          "label": "Moderately Dissected Structural Lower Plateau",
          "color": "#ed7361"
        },
        {
          "value": "Older Flood Plain",
          "label": "Older Flood Plain",
          "color": "#dd65c7"
        },
        {
          "value": "Pediment Pediplain Complex",
          "label": "Pediment Pediplain Complex",
          "color": "#ef489c"
        },
        {
          "value": "Pond",
          "label": "Pond",
          "color": "#be38d3"
        },
        {
          "value": "River",
          "label": "River",
          "color": "#a1e240"
        },
        {
          "value": "WatBod - Lake",
          "label": "WatBod - Lake",
          "color": "#57e21b"
        },
        {
          "value": "Waterbodies - unclassified",
          "label": "Waterbodies - unclassified",
          "color": "#71df97"
        },
        {
          "value": "Younger Alluvial Plain",
          "label": "Younger Alluvial Plain",
          "color": "#31a2d3"
        },
        {
          "value": "NULL",
          "label": "NULL",
          "color": "#84ecc9"
        }
      ],
      "defaultColor": "#94a3b8",
      "outlineColor": "#334155",
      "outlineWidth": 0.5
    },
    "legend": {
      "items": [
        {
          "label": "Active Flood Plain",
          "color": "#a869d7",
          "stroke": "#334155"
        },
        {
          "label": "Active Quarry",
          "color": "#c6d059",
          "stroke": "#334155"
        },
        {
          "label": "Anthropogenic unclassified terrain",
          "color": "#ea8c3e",
          "stroke": "#334155"
        },
        {
          "label": "Dam and Reservoir",
          "color": "#30e534",
          "stroke": "#334155"
        },
        {
          "label": "Low Dissected Denudational Hills and Valleys",
          "color": "#e4bd3e",
          "stroke": "#334155"
        },
        {
          "label": "Low Dissected Structural Hills and Valleys",
          "color": "#77d2d0",
          "stroke": "#334155"
        },
        {
          "label": "Low Dissected Structural Lower Plateau",
          "color": "#1a5dc8",
          "stroke": "#334155"
        },
        {
          "label": "Moderately Dissected Denudational Hills and Valleys",
          "color": "#d45b71",
          "stroke": "#334155"
        },
        {
          "label": "Moderately Dissected Denudational Lower Plateau",
          "color": "#7b59e4",
          "stroke": "#334155"
        },
        {
          "label": "Moderately Dissected Structural Hills and Valleys",
          "color": "#3e4af0",
          "stroke": "#334155"
        },
        {
          "label": "Moderately Dissected Structural Lower Plateau",
          "color": "#ed7361",
          "stroke": "#334155"
        },
        {
          "label": "Older Flood Plain",
          "color": "#dd65c7",
          "stroke": "#334155"
        },
        {
          "label": "Pediment Pediplain Complex",
          "color": "#ef489c",
          "stroke": "#334155"
        },
        {
          "label": "Pond",
          "color": "#be38d3",
          "stroke": "#334155"
        },
        {
          "label": "River",
          "color": "#a1e240",
          "stroke": "#334155"
        },
        {
          "label": "WatBod - Lake",
          "color": "#57e21b",
          "stroke": "#334155"
        },
        {
          "label": "Waterbodies - unclassified",
          "color": "#71df97",
          "stroke": "#334155"
        },
        {
          "label": "Younger Alluvial Plain",
          "color": "#31a2d3",
          "stroke": "#334155"
        },
        {
          "label": "NULL",
          "color": "#84ecc9",
          "stroke": "#334155"
        }
      ]
    }
  },
  {
    "id": "lineaments",
    "name": "Lineaments",
    "category": "Hydrogeology & Geology",
    "type": "vector",
    "geometryType": "line",
    "url": "data/Vector/Lineaments.geojson",
    "description": "Structural lineaments styled from Lineaments.qml.",
    "default_visible": false,
    "opacity": 0.95,
    "crs": "EPSG:4326",
    "style": {
      "mode": "categorized",
      "property": "l2descript",
      "categories": [
        {
          "value": "Axial trace of fold",
          "label": "Axial trace of fold",
          "color": "#ea34d8"
        },
        {
          "value": "Joint/Fracture",
          "label": "Joint/Fracture",
          "color": "#43ca4f"
        },
        {
          "value": "Shear zone",
          "label": "Shear zone",
          "color": "#678fcb"
        }
      ],
      "defaultColor": "#f43f5e",
      "lineWidth": 2.2
    },
    "legend": {
      "items": [
        {
          "label": "Axial trace of fold",
          "color": "#ea34d8"
        },
        {
          "label": "Joint/Fracture",
          "color": "#43ca4f"
        },
        {
          "label": "Shear zone",
          "color": "#678fcb"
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
    "id": "lulc_2025_26",
    "name": "LULC 2025–26",
    "category": "Land Cover & Degradation",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/lulc_2025_26.png",
    "coordinates": [
      [
        77.512572,
        22.614548
      ],
      [
        86.890354,
        22.614548
      ],
      [
        86.890354,
        17.525952
      ],
      [
        77.512572,
        17.525952
      ]
    ],
    "opacity": 0.78,
    "crs": "EPSG:4326",
    "default_visible": false,
    "cogUrl": "../Raster/COG/LULC_2025_26.tif",
    "description": "LULC 2025-26 classified raster rendered from LULC_2025_26.qml.txt (COG available).",
    "legend": {
      "items": [
        {
          "label": "Built Up",
          "color": "#ff0000"
        },
        {
          "label": "Kharif Water",
          "color": "#74ccf4"
        },
        {
          "label": "Kharif And Rabi Water",
          "color": "#1ca3ec"
        },
        {
          "label": "Kharif And Rabi And Zaid Water",
          "color": "#0f5e9c"
        },
        {
          "label": "Crops",
          "color": "#f1c232"
        },
        {
          "label": "Trees",
          "color": "#38761d"
        },
        {
          "label": "Barren Land",
          "color": "#a9a9a9"
        },
        {
          "label": "Single Kharif Cropping",
          "color": "#bad93e"
        },
        {
          "label": "Single Non-Kharif Cropping",
          "color": "#f59d22"
        },
        {
          "label": "Double Cropping",
          "color": "#ff9371"
        },
        {
          "label": "Tripple Or Annual Or Perennial Cropping",
          "color": "#b3561d"
        },
        {
          "label": "Shrubs And Scrubs",
          "color": "#a9a9a9"
        }
      ]
    },
    "tileUrl": "assets/tiles/lulc_2025_26/{z}/{x}/{y}.png?v=11",
    "minzoom": 6,
    "maxzoom": 14
  },
  {
    "id": "land_degradation",
    "name": "Land Degradation",
    "category": "Land Cover & Degradation",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/land_degradation.png?v=7",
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
          "label": "Others -RiverineSands/Sea Ingress etc",
          "color": "#94a3b8"
        },
        {
          "label": "Water Erosion -Sheet erosion - Slight",
          "color": "#fde047"
        },
        {
          "label": "Anthropogenic -Mining and dump areas",
          "color": "#a855f7"
        },
        {
          "label": "Water Erosion -Sheet erosion - Moderate",
          "color": "#fb923c"
        },
        {
          "label": "Salinisation / Alkalisation -Sodic -  Moderate",
          "color": "#f472b6"
        },
        {
          "label": "Water Erosion -Sheet erosion - Severe",
          "color": "#ef4444"
        },
        {
          "label": "Salinisation / Alkalisation -Sodic -  Slight",
          "color": "#f9a8d4"
        },
        {
          "label": "Others -Barren rocky / Stony waste",
          "color": "#78716c"
        },
        {
          "label": "Water Erosion -Gullies",
          "color": "#b91c1c"
        },
        {
          "label": "Water Erosion -Rills",
          "color": "#dc2626"
        },
        {
          "label": "Water logging -Surface ponding - Seasonal",
          "color": "#0ea5e9"
        },
        {
          "label": "Anthropogenic -Brick kiln",
          "color": "#be123c"
        },
        {
          "label": "No Apparent Degradation / Non-Degraded",
          "color": "#bbf7d0"
        }
      ]
    },
    "default_visible": false,
    "cogUrl": "../Raster/COG/Land_Degradiation.tif",
    "description": "Land degradation classes styled from Land_degradtion.vat.dbf."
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
  },
  {
    "id": "annual_mean_mm",
    "name": "Annual Mean Rainfall (mm)",
    "category": "Rainfall",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/annual_mean_mm.png",
    "coordinates": [
      [
        77.5126,
        22.61451
      ],
      [
        86.8901,
        22.61451
      ],
      [
        86.8901,
        17.52451
      ],
      [
        77.5126,
        17.52451
      ]
    ],
    "opacity": 0.78,
    "crs": "EPSG:4326",
    "default_visible": false,
    "cogUrl": "../Raster/COG/annual_mean_mm.tif",
    "description": "Styled rainfall raster (Annual Mean Rainfall (mm)) rendered from annual_mean_mm.qml (COG available).",
    "legend": {
      "items": [
        {
          "label": "834.0 to 1029.0",
          "color": "#eef8b3"
        },
        {
          "label": "1029.0 to 1224.0",
          "color": "#75c9bd"
        },
        {
          "label": "1224.0 to 1419.0",
          "color": "#1f7db6"
        },
        {
          "label": "1419.0 to 1614.0",
          "color": "#13266f"
        }
      ]
    }
  },
  {
    "id": "annual_trend_mm_per_yr",
    "name": "Annual Rainfall Trend (mm/yr)",
    "category": "Rainfall",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/annual_trend_mm_per_yr.png",
    "coordinates": [
      [
        77.5126,
        22.61451
      ],
      [
        86.8901,
        22.61451
      ],
      [
        86.8901,
        17.52451
      ],
      [
        77.5126,
        17.52451
      ]
    ],
    "opacity": 0.78,
    "crs": "EPSG:4326",
    "default_visible": false,
    "cogUrl": "../Raster/COG/annual_trend_mm_per_yr.tif",
    "description": "Styled rainfall raster (Annual Rainfall Trend (mm/yr)) rendered from annual_trend_mm_per_yr.qml (COG available).",
    "legend": {
      "items": [
        {
          "label": "-15 to -10",
          "color": "#804a09"
        },
        {
          "label": "-10 to -5",
          "color": "#cea053"
        },
        {
          "label": "-5 to 0",
          "color": "#f6eacb"
        },
        {
          "label": "0 to 5",
          "color": "#ceece8"
        },
        {
          "label": "5 to 10",
          "color": "#58b0a7"
        },
        {
          "label": "10 to 15",
          "color": "#015d54"
        }
      ]
    }
  },
  {
    "id": "dryspell_10d_per_year",
    "name": "Dry Spell (>=10 days/yr)",
    "category": "Rainfall",
    "type": "raster",
    "geometryType": "raster",
    "url": "assets/rasters/dryspell_10d_per_year.png",
    "coordinates": [
      [
        77.5126,
        22.61451
      ],
      [
        86.8901,
        22.61451
      ],
      [
        86.8901,
        17.52451
      ],
      [
        77.5126,
        17.52451
      ]
    ],
    "opacity": 0.78,
    "crs": "EPSG:4326",
    "default_visible": false,
    "cogUrl": "../Raster/COG/dryspell_10d_per_year.tif",
    "description": "Styled rainfall raster (Dry Spell (>=10 days/yr)) rendered from dryspell_10d_per_year.qml (COG available).",
    "legend": {
      "items": [
        {
          "label": "0.3431 to 0.8487",
          "color": "#fee9ca"
        },
        {
          "label": "0.8487 to 1.354",
          "color": "#f98254"
        },
        {
          "label": "1.354 to 1.86",
          "color": "#930000"
        }
      ]
    }
  }
];
