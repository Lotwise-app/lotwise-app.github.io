/* Generated from src/ – do not edit, run npm run build */
var LotwiseProviderStatus = {
  "version": 1,
  "tested": "2026-12-11T14:02:38Z",
  "live": "2026-12-11T12:23:07Z",
  "suite": "tests/browser_v310.py",
  "features": [
    "chart",
    "timeframes",
    "live",
    "paper",
    "replay",
    "calc",
    "search",
    "hours",
    "source"
  ],
  "providers": [
    {
      "id": "binance",
      "kind": "crypto",
      "name": "Binance",
      "source": "USDT-M perpetual",
      "cells": {
        "chart": {
          "s": "ok",
          "checks": 2,
          "r": []
        },
        "timeframes": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "live": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "paper": {
          "s": "ok",
          "checks": 2,
          "r": []
        },
        "replay": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "calc": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "search": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "hours": {
          "s": "na",
          "checks": 0,
          "r": [
            {
              "key": "always_open",
              "vars": {}
            }
          ]
        },
        "source": {
          "s": "warn",
          "checks": 2,
          "r": [
            {
              "key": "live_blocked",
              "vars": {
                "ids": "Binance USDT-M REST, Binance WebSocket"
              }
            }
          ]
        }
      }
    },
    {
      "id": "okx",
      "kind": "crypto",
      "name": "OKX",
      "source": "USDT perpetual swap",
      "cells": {
        "chart": {
          "s": "ok",
          "checks": 2,
          "r": []
        },
        "timeframes": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "live": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "paper": {
          "s": "ok",
          "checks": 2,
          "r": []
        },
        "replay": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "calc": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "search": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "hours": {
          "s": "na",
          "checks": 0,
          "r": [
            {
              "key": "always_open",
              "vars": {}
            }
          ]
        },
        "source": {
          "s": "ok",
          "checks": 2,
          "r": [
            {
              "key": "live_ok",
              "vars": {
                "ids": "OKX REST (XAU perp), OKX WebSocket"
              }
            }
          ]
        }
      }
    },
    {
      "id": "bybit",
      "kind": "crypto",
      "name": "Bybit",
      "source": "USDT perpetual linear",
      "cells": {
        "chart": {
          "s": "warn",
          "checks": 3,
          "r": [
            {
              "key": "history_other",
              "vars": {
                "src": "OKX"
              }
            }
          ]
        },
        "timeframes": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "live": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "paper": {
          "s": "ok",
          "checks": 2,
          "r": []
        },
        "replay": {
          "s": "no",
          "checks": 1,
          "r": [
            {
              "key": "no_history",
              "vars": {}
            }
          ]
        },
        "calc": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "search": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "hours": {
          "s": "na",
          "checks": 0,
          "r": [
            {
              "key": "always_open",
              "vars": {}
            }
          ]
        },
        "source": {
          "s": "ok",
          "checks": 1,
          "r": [
            {
              "key": "live_ok",
              "vars": {
                "ids": "Bybit WebSocket"
              }
            }
          ]
        }
      }
    },
    {
      "id": "bitget",
      "kind": "crypto",
      "name": "Bitget",
      "source": "USDT-FUTURES",
      "cells": {
        "chart": {
          "s": "ok",
          "checks": 2,
          "r": []
        },
        "timeframes": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "live": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "paper": {
          "s": "ok",
          "checks": 2,
          "r": []
        },
        "replay": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "calc": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "search": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "hours": {
          "s": "na",
          "checks": 0,
          "r": [
            {
              "key": "always_open",
              "vars": {}
            }
          ]
        },
        "source": {
          "s": "ok",
          "checks": 2,
          "r": [
            {
              "key": "live_ok",
              "vars": {
                "ids": "Bitget REST, Bitget WebSocket"
              }
            }
          ]
        }
      }
    },
    {
      "id": "gate",
      "kind": "crypto",
      "name": "Gate",
      "source": "USDT perpetual",
      "cells": {
        "chart": {
          "s": "ok",
          "checks": 2,
          "r": []
        },
        "timeframes": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "live": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "paper": {
          "s": "ok",
          "checks": 2,
          "r": []
        },
        "replay": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "calc": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "search": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "hours": {
          "s": "na",
          "checks": 0,
          "r": [
            {
              "key": "always_open",
              "vars": {}
            }
          ]
        },
        "source": {
          "s": "ok",
          "checks": 2,
          "r": [
            {
              "key": "live_ok",
              "vars": {
                "ids": "Gate REST, Gate WebSocket"
              }
            }
          ]
        }
      }
    },
    {
      "id": "mexc",
      "kind": "crypto",
      "name": "MEXC",
      "source": "USDT perpetual",
      "cells": {
        "chart": {
          "s": "warn",
          "checks": 3,
          "r": [
            {
              "key": "history_other",
              "vars": {
                "src": "OKX"
              }
            }
          ]
        },
        "timeframes": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "live": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "paper": {
          "s": "ok",
          "checks": 2,
          "r": []
        },
        "replay": {
          "s": "no",
          "checks": 1,
          "r": [
            {
              "key": "no_history",
              "vars": {}
            }
          ]
        },
        "calc": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "search": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "hours": {
          "s": "na",
          "checks": 0,
          "r": [
            {
              "key": "always_open",
              "vars": {}
            }
          ]
        },
        "source": {
          "s": "ok",
          "checks": 1,
          "r": [
            {
              "key": "live_ok",
              "vars": {
                "ids": "MEXC WebSocket"
              }
            }
          ]
        }
      }
    },
    {
      "id": "bingx",
      "kind": "crypto",
      "name": "BingX",
      "source": "USDT-M swap",
      "cells": {
        "chart": {
          "s": "warn",
          "checks": 3,
          "r": [
            {
              "key": "history_other",
              "vars": {
                "src": "OKX"
              }
            }
          ]
        },
        "timeframes": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "live": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "paper": {
          "s": "ok",
          "checks": 2,
          "r": []
        },
        "replay": {
          "s": "no",
          "checks": 1,
          "r": [
            {
              "key": "no_history",
              "vars": {}
            }
          ]
        },
        "calc": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "search": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "hours": {
          "s": "na",
          "checks": 0,
          "r": [
            {
              "key": "always_open",
              "vars": {}
            }
          ]
        },
        "source": {
          "s": "ok",
          "checks": 1,
          "r": [
            {
              "key": "live_ok",
              "vars": {
                "ids": "BingX WebSocket (gzip)"
              }
            }
          ]
        }
      }
    },
    {
      "id": "hyperliquid",
      "kind": "crypto",
      "name": "Hyperliquid",
      "source": "perpetual",
      "cells": {
        "chart": {
          "s": "ok",
          "checks": 2,
          "r": []
        },
        "timeframes": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "live": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "paper": {
          "s": "ok",
          "checks": 2,
          "r": []
        },
        "replay": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "calc": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "search": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "hours": {
          "s": "na",
          "checks": 0,
          "r": [
            {
              "key": "always_open",
              "vars": {}
            }
          ]
        },
        "source": {
          "s": "ok",
          "checks": 2,
          "r": [
            {
              "key": "live_ok",
              "vars": {
                "ids": "Hyperliquid REST (crypto), Hyperliquid WebSocket (crypto)"
              }
            }
          ]
        }
      }
    },
    {
      "id": "icmarkets",
      "kind": "cfd",
      "name": "IC Markets",
      "source": "Kraken \xB7 Hyperliquid xyz \xB7 Frankfurter",
      "cells": {
        "chart": {
          "s": "warn",
          "checks": 4,
          "r": [
            {
              "key": "reference_price",
              "vars": {}
            }
          ]
        },
        "timeframes": {
          "s": "ok",
          "checks": 6,
          "r": []
        },
        "live": {
          "s": "ok",
          "checks": 2,
          "r": []
        },
        "paper": {
          "s": "warn",
          "checks": 14,
          "r": [
            {
              "key": "spread_partial",
              "vars": {
                "n": "4",
                "total": "24"
              }
            },
            {
              "key": "comm_partial",
              "vars": {
                "n": "17",
                "total": "24"
              }
            }
          ]
        },
        "replay": {
          "s": "warn",
          "checks": 14,
          "r": [
            {
              "key": "replay_depth_kraken",
              "vars": {
                "n": "720"
              }
            }
          ]
        },
        "calc": {
          "s": "ok",
          "checks": 2,
          "r": []
        },
        "search": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "hours": {
          "s": "warn",
          "checks": 2,
          "r": [
            {
              "key": "hours_partial",
              "vars": {
                "n": "19",
                "total": "24"
              }
            }
          ]
        },
        "source": {
          "s": "ok",
          "checks": 6,
          "r": [
            {
              "key": "live_ok",
              "vars": {
                "ids": "Kraken spot REST (FX OHLC), Kraken WebSocket v2 (FX OHLC), Hyperliquid xyz REST (TradFi candles), Hyperliquid xyz REST (latest prices), Hyperliquid WebSocket (xyz candles), Frankfurter / ECB (daily FX)"
              }
            }
          ]
        }
      }
    },
    {
      "id": "pepperstone",
      "kind": "cfd",
      "name": "Pepperstone",
      "source": "Kraken \xB7 Hyperliquid xyz \xB7 Frankfurter",
      "cells": {
        "chart": {
          "s": "warn",
          "checks": 4,
          "r": [
            {
              "key": "reference_price",
              "vars": {}
            }
          ]
        },
        "timeframes": {
          "s": "ok",
          "checks": 6,
          "r": []
        },
        "live": {
          "s": "ok",
          "checks": 2,
          "r": []
        },
        "paper": {
          "s": "warn",
          "checks": 14,
          "r": [
            {
              "key": "spread_partial",
              "vars": {
                "n": "2",
                "total": "24"
              }
            },
            {
              "key": "comm_partial",
              "vars": {
                "n": "18",
                "total": "24"
              }
            }
          ]
        },
        "replay": {
          "s": "warn",
          "checks": 14,
          "r": [
            {
              "key": "replay_depth_kraken",
              "vars": {
                "n": "720"
              }
            }
          ]
        },
        "calc": {
          "s": "ok",
          "checks": 2,
          "r": []
        },
        "search": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "hours": {
          "s": "warn",
          "checks": 2,
          "r": [
            {
              "key": "hours_partial",
              "vars": {
                "n": "0",
                "total": "24"
              }
            }
          ]
        },
        "source": {
          "s": "ok",
          "checks": 6,
          "r": [
            {
              "key": "live_ok",
              "vars": {
                "ids": "Kraken spot REST (FX OHLC), Kraken WebSocket v2 (FX OHLC), Hyperliquid xyz REST (TradFi candles), Hyperliquid xyz REST (latest prices), Hyperliquid WebSocket (xyz candles), Frankfurter / ECB (daily FX)"
              }
            }
          ]
        }
      }
    },
    {
      "id": "vtmarkets",
      "kind": "cfd",
      "name": "VT Markets",
      "source": "Kraken \xB7 Hyperliquid xyz \xB7 Frankfurter",
      "cells": {
        "chart": {
          "s": "warn",
          "checks": 2,
          "r": [
            {
              "key": "reference_price",
              "vars": {}
            }
          ]
        },
        "timeframes": {
          "s": "ok",
          "checks": 3,
          "r": []
        },
        "live": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "paper": {
          "s": "warn",
          "checks": 7,
          "r": [
            {
              "key": "spread_partial",
              "vars": {
                "n": "1",
                "total": "24"
              }
            },
            {
              "key": "comm_partial",
              "vars": {
                "n": "16",
                "total": "24"
              }
            }
          ]
        },
        "replay": {
          "s": "warn",
          "checks": 14,
          "r": [
            {
              "key": "replay_depth_kraken",
              "vars": {
                "n": "720"
              }
            }
          ]
        },
        "calc": {
          "s": "ok",
          "checks": 2,
          "r": []
        },
        "search": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "hours": {
          "s": "warn",
          "checks": 2,
          "r": [
            {
              "key": "hours_partial",
              "vars": {
                "n": "0",
                "total": "24"
              }
            }
          ]
        },
        "source": {
          "s": "ok",
          "checks": 6,
          "r": [
            {
              "key": "live_ok",
              "vars": {
                "ids": "Kraken spot REST (FX OHLC), Kraken WebSocket v2 (FX OHLC), Hyperliquid xyz REST (TradFi candles), Hyperliquid xyz REST (latest prices), Hyperliquid WebSocket (xyz candles), Frankfurter / ECB (daily FX)"
              }
            }
          ]
        }
      }
    },
    {
      "id": "exness",
      "kind": "cfd",
      "name": "Exness",
      "source": "Kraken \xB7 Hyperliquid xyz \xB7 Frankfurter",
      "cells": {
        "chart": {
          "s": "warn",
          "checks": 2,
          "r": [
            {
              "key": "reference_price",
              "vars": {}
            }
          ]
        },
        "timeframes": {
          "s": "ok",
          "checks": 3,
          "r": []
        },
        "live": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "paper": {
          "s": "warn",
          "checks": 7,
          "r": [
            {
              "key": "spread_partial",
              "vars": {
                "n": "1",
                "total": "24"
              }
            },
            {
              "key": "comm_partial",
              "vars": {
                "n": "15",
                "total": "24"
              }
            }
          ]
        },
        "replay": {
          "s": "warn",
          "checks": 14,
          "r": [
            {
              "key": "replay_depth_kraken",
              "vars": {
                "n": "720"
              }
            }
          ]
        },
        "calc": {
          "s": "ok",
          "checks": 2,
          "r": []
        },
        "search": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "hours": {
          "s": "warn",
          "checks": 2,
          "r": [
            {
              "key": "hours_partial",
              "vars": {
                "n": "0",
                "total": "24"
              }
            }
          ]
        },
        "source": {
          "s": "ok",
          "checks": 6,
          "r": [
            {
              "key": "live_ok",
              "vars": {
                "ids": "Kraken spot REST (FX OHLC), Kraken WebSocket v2 (FX OHLC), Hyperliquid xyz REST (TradFi candles), Hyperliquid xyz REST (latest prices), Hyperliquid WebSocket (xyz candles), Frankfurter / ECB (daily FX)"
              }
            }
          ]
        }
      }
    },
    {
      "id": "fpmarkets",
      "kind": "cfd",
      "name": "FP Markets",
      "source": "Kraken \xB7 Hyperliquid xyz \xB7 Frankfurter",
      "cells": {
        "chart": {
          "s": "warn",
          "checks": 2,
          "r": [
            {
              "key": "reference_price",
              "vars": {}
            }
          ]
        },
        "timeframes": {
          "s": "ok",
          "checks": 3,
          "r": []
        },
        "live": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "paper": {
          "s": "warn",
          "checks": 7,
          "r": [
            {
              "key": "spread_partial",
              "vars": {
                "n": "8",
                "total": "24"
              }
            }
          ]
        },
        "replay": {
          "s": "warn",
          "checks": 14,
          "r": [
            {
              "key": "replay_depth_kraken",
              "vars": {
                "n": "720"
              }
            }
          ]
        },
        "calc": {
          "s": "ok",
          "checks": 2,
          "r": []
        },
        "search": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "hours": {
          "s": "warn",
          "checks": 2,
          "r": [
            {
              "key": "hours_partial",
              "vars": {
                "n": "0",
                "total": "24"
              }
            }
          ]
        },
        "source": {
          "s": "ok",
          "checks": 6,
          "r": [
            {
              "key": "live_ok",
              "vars": {
                "ids": "Kraken spot REST (FX OHLC), Kraken WebSocket v2 (FX OHLC), Hyperliquid xyz REST (TradFi candles), Hyperliquid xyz REST (latest prices), Hyperliquid WebSocket (xyz candles), Frankfurter / ECB (daily FX)"
              }
            }
          ]
        }
      }
    },
    {
      "id": "xm",
      "kind": "cfd",
      "name": "XM",
      "source": "Kraken \xB7 Hyperliquid xyz \xB7 Frankfurter",
      "cells": {
        "chart": {
          "s": "warn",
          "checks": 2,
          "r": [
            {
              "key": "reference_price",
              "vars": {}
            }
          ]
        },
        "timeframes": {
          "s": "ok",
          "checks": 3,
          "r": []
        },
        "live": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "paper": {
          "s": "warn",
          "checks": 7,
          "r": [
            {
              "key": "spread_partial",
              "vars": {
                "n": "0",
                "total": "24"
              }
            },
            {
              "key": "comm_partial",
              "vars": {
                "n": "0",
                "total": "24"
              }
            }
          ]
        },
        "replay": {
          "s": "warn",
          "checks": 14,
          "r": [
            {
              "key": "replay_depth_kraken",
              "vars": {
                "n": "720"
              }
            }
          ]
        },
        "calc": {
          "s": "ok",
          "checks": 2,
          "r": []
        },
        "search": {
          "s": "ok",
          "checks": 1,
          "r": []
        },
        "hours": {
          "s": "warn",
          "checks": 2,
          "r": [
            {
              "key": "hours_partial",
              "vars": {
                "n": "0",
                "total": "24"
              }
            }
          ]
        },
        "source": {
          "s": "ok",
          "checks": 6,
          "r": [
            {
              "key": "live_ok",
              "vars": {
                "ids": "Kraken spot REST (FX OHLC), Kraken WebSocket v2 (FX OHLC), Hyperliquid xyz REST (TradFi candles), Hyperliquid xyz REST (latest prices), Hyperliquid WebSocket (xyz candles), Frankfurter / ECB (daily FX)"
              }
            }
          ]
        }
      }
    }
  ],
  "notAdded": [
    {
      "name": "Admirals",
      "code": "http403",
      "reason": "spec pages refused the request (HTTP 403)"
    },
    {
      "name": "OANDA",
      "code": "script",
      "reason": "spread and margin tables are filled by script after loading; no values in the page"
    },
    {
      "name": "IG",
      "code": "login",
      "reason": "contract details per market need a login or a region-specific page"
    },
    {
      "name": "Plus500",
      "code": "http403",
      "reason": "instrument pages refused the request (HTTP 403)"
    }
  ],
  "missingSymbols": [
    "US30",
    "GER40",
    "UK100"
  ]
};
if (typeof module !== "undefined") module.exports = LotwiseProviderStatus;
