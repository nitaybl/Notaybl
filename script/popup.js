const _0x1cdce1 = _0x369f;
(function (_0x28e6c4, _0x31d82b) {
    const _0x58e895 = _0x369f, _0xcd99a6 = _0x28e6c4();
    while (!![]) {
        try {
            const _0x394fbf = parseInt(_0x58e895(0x184)) / (0x5a3 * 0x4 + 0x246b + -0x3af6) + -parseInt(_0x58e895(0x183)) / (-0x1 * 0x674 + 0x11 * -0x1b1 + -0x2337 * -0x1) + parseInt(_0x58e895(0x154)) / (-0xac + 0x172 * -0x5 + 0x7e9) * (parseInt(_0x58e895(0x159)) / (0xfd4 * 0x1 + -0x116d + 0x19d)) + parseInt(_0x58e895(0x164)) / (0x32b * 0x4 + -0x1 * -0x5d5 + -0x127c) * (-parseInt(_0x58e895(0x166)) / (-0x70a + -0xf * 0x1b4 + 0x1 * 0x209c)) + parseInt(_0x58e895(0x1c9)) / (-0x1d73 + 0x214 * 0x2 + 0x1 * 0x1952) + -parseInt(_0x58e895(0x177)) / (0x13e1 + -0x476 + 0x3 * -0x521) * (-parseInt(_0x58e895(0x1c3)) / (-0x4 * 0x70d + 0x1b * -0x7 + 0x1cfa)) + -parseInt(_0x58e895(0x194)) / (0x191d + -0x1ecb + 0x5b8);
            if (_0x394fbf === _0x31d82b)
                break;
            else
                _0xcd99a6['push'](_0xcd99a6['shift']());
        } catch (_0x46b7ea) {
            _0xcd99a6['push'](_0xcd99a6['shift']());
        }
    }
}(_0x236c, -0x4 * 0x1bab1 + -0x22843 + -0x4 * -0x351e8));
const statusEl = document[_0x1cdce1(0x1ce) + _0x1cdce1(0x1a4)](_0x1cdce1(0x189)), openBtn = document[_0x1cdce1(0x1ce) + _0x1cdce1(0x1a4)](_0x1cdce1(0x141)), params = new URLSearchParams(window[_0x1cdce1(0x1d6)][_0x1cdce1(0x15c)]), sourceTabId = Number[_0x1cdce1(0x132)](params[_0x1cdce1(0x188)](_0x1cdce1(0x186)) || '', -0x1d50 + -0x1d38 + 0x3a92), sourceWindowId = Number[_0x1cdce1(0x132)](params[_0x1cdce1(0x188)](_0x1cdce1(0x131)) || '', 0x600 + 0x1 * -0x431 + -0x1c5), shouldAutoClose = window[_0x1cdce1(0x1d6)][_0x1cdce1(0x168)][_0x1cdce1(0x198)](_0x1cdce1(0x1ab) + 'l');
function setStatus(_0xf36210, _0x42f9b9 = _0x1cdce1(0x13e)) {
    const _0x5a0f08 = _0x1cdce1;
    if (!statusEl)
        return;
    statusEl[_0x5a0f08(0x143) + 't'] = _0xf36210, statusEl[_0x5a0f08(0x17e)] = _0x5a0f08(0x17d) + _0x42f9b9;
}
function isRestrictedUrl(_0x2feb15) {
    const _0x6e22cd = _0x1cdce1, _0x51019f = {
            'yDpuo': _0x6e22cd(0x1ad),
            'BKRoK': _0x6e22cd(0x15b) + _0x6e22cd(0x13f),
            'xsIqF': _0x6e22cd(0x1d2),
            'MRARY': _0x6e22cd(0x145),
            'eCcJa': _0x6e22cd(0x1d1) + _0x6e22cd(0x156) + _0x6e22cd(0x157),
            'TniGe': _0x6e22cd(0x1a6) + _0x6e22cd(0x1a5) + _0x6e22cd(0x187) + _0x6e22cd(0x1c0)
        };
    if (!_0x2feb15)
        return !![];
    return _0x2feb15[_0x6e22cd(0x17c)](_0x51019f[_0x6e22cd(0x176)]) || _0x2feb15[_0x6e22cd(0x17c)](_0x51019f[_0x6e22cd(0x162)]) || _0x2feb15[_0x6e22cd(0x17c)](_0x51019f[_0x6e22cd(0x14c)]) || _0x2feb15[_0x6e22cd(0x17c)](_0x51019f[_0x6e22cd(0x1b4)]) || _0x2feb15[_0x6e22cd(0x19f)](_0x51019f[_0x6e22cd(0x137)]) || _0x2feb15[_0x6e22cd(0x19f)](_0x51019f[_0x6e22cd(0x148)]);
}
async function getActiveTab() {
    const _0x162396 = _0x1cdce1, _0x4095dc = await chrome[_0x162396(0x1b9)][_0x162396(0x149)]({
            'active': !![],
            'currentWindow': !![]
        });
    return _0x4095dc && _0x4095dc[_0x162396(0x15a)] ? _0x4095dc[0x1f45 * 0x1 + 0x16b6 + -0x1 * 0x35fb] : null;
}
async function getTabById(_0x7b9073) {
    const _0x56d54c = _0x1cdce1, _0x7364b5 = {
            'FWpgW': function (_0x1273c2, _0x470afa) {
                return _0x1273c2 <= _0x470afa;
            }
        };
    if (!Number[_0x56d54c(0x171)](_0x7b9073) || _0x7364b5[_0x56d54c(0x161)](_0x7b9073, -0x21f2 + -0x9 * 0x37a + -0x32 * -0x14e))
        return null;
    try {
        return await chrome[_0x56d54c(0x1b9)][_0x56d54c(0x188)](_0x7b9073);
    } catch (_0x4506bc) {
        return null;
    }
}
async function getFallbackTabFromWindow(_0x1cab62) {
    const _0x117b45 = _0x1cdce1, _0x54addc = {
            'OUfHs': function (_0x373bdc, _0x21b68b) {
                return _0x373bdc < _0x21b68b;
            },
            'kLgan': function (_0x3831d6, _0x7d947f) {
                return _0x3831d6(_0x7d947f);
            }
        };
    if (!Number[_0x117b45(0x171)](_0x1cab62) || _0x54addc[_0x117b45(0x182)](_0x1cab62, 0x243a * -0x1 + 0x541 + -0x1ef9 * -0x1))
        return null;
    try {
        const _0x99aa64 = await chrome[_0x117b45(0x1b9)][_0x117b45(0x149)]({ 'windowId': _0x1cab62 });
        if (!_0x99aa64 || !_0x99aa64[_0x117b45(0x15a)])
            return null;
        for (const _0x2ed2de of _0x99aa64) {
            if (!_0x2ed2de || !_0x2ed2de['id'])
                continue;
            if (_0x54addc[_0x117b45(0x175)](isRestrictedUrl, _0x2ed2de[_0x117b45(0x13a)] || ''))
                continue;
            return _0x2ed2de;
        }
    } catch (_0x40db0b) {
    }
    return null;
}
async function resolveTargetTab() {
    const _0x125189 = _0x1cdce1, _0x427558 = {
            'QqasX': function (_0xb9b541, _0x460afd) {
                return _0xb9b541(_0x460afd);
            },
            'cbkkI': function (_0x226859) {
                return _0x226859();
            }
        }, _0x20c700 = await _0x427558[_0x125189(0x178)](getTabById, sourceTabId);
    if (_0x20c700)
        return _0x20c700;
    const _0x5a186f = await _0x427558[_0x125189(0x178)](getFallbackTabFromWindow, sourceWindowId);
    if (_0x5a186f)
        return _0x5a186f;
    return _0x427558[_0x125189(0x14b)](getActiveTab);
}
function _0x369f(_0x2c4a88, _0x5000f5) {
    _0x2c4a88 = _0x2c4a88 - (-0x1910 + 0x1 * 0x1acd + -0x92);
    const _0x36a043 = _0x236c();
    let _0x5bca17 = _0x36a043[_0x2c4a88];
    return _0x5bca17;
}
async function openPanel() {
    const _0x476099 = _0x1cdce1, _0x55cd87 = {
            'CrqvD': function (_0x41f9f8, _0x308077, _0xc8f591) {
                return _0x41f9f8(_0x308077, _0xc8f591);
            },
            'BKRNX': _0x476099(0x1b6) + _0x476099(0x15f) + _0x476099(0x16e) + '..',
            'uvZcM': _0x476099(0x13e),
            'scepm': function (_0x9a993a) {
                return _0x9a993a();
            },
            'vjteC': function (_0x1c2299, _0x2f6c25, _0x104d27) {
                return _0x1c2299(_0x2f6c25, _0x104d27);
            },
            'hvELh': _0x476099(0x1aa) + _0x476099(0x18b) + 'd.',
            'yOCmx': _0x476099(0x1ae),
            'MUVGv': function (_0xa24d0d, _0x879cf7) {
                return _0xa24d0d(_0x879cf7);
            },
            'COjVs': _0x476099(0x139) + _0x476099(0x191) + _0x476099(0x17a) + _0x476099(0x142) + _0x476099(0x19e) + '.',
            'mXJiM': _0x476099(0x19b) + _0x476099(0x13b) + _0x476099(0x1d0),
            'tatdU': _0x476099(0x158) + _0x476099(0x1b8) + _0x476099(0x153),
            'RQXWc': function (_0x476127, _0x1544ee, _0x3f0ed7) {
                return _0x476127(_0x1544ee, _0x3f0ed7);
            },
            'grtjU': function (_0x5c6698, _0x5a3a50, _0x3c3285) {
                return _0x5c6698(_0x5a3a50, _0x3c3285);
            },
            'RameR': _0x476099(0x16d) + _0x476099(0x1bc) + _0x476099(0x1c6) + _0x476099(0x1a1),
            'tordI': _0x476099(0x16b) + _0x476099(0x1bc) + _0x476099(0x18e) + _0x476099(0x16f) + _0x476099(0x1c8)
        };
    try {
        openBtn[_0x476099(0x19d)] = !![], _0x55cd87[_0x476099(0x180)](setStatus, _0x55cd87[_0x476099(0x1bd)], _0x55cd87[_0x476099(0x167)]);
        const _0x4975f9 = await _0x55cd87[_0x476099(0x130)](resolveTargetTab);
        if (!_0x4975f9 || !_0x4975f9['id']) {
            _0x55cd87[_0x476099(0x163)](setStatus, _0x55cd87[_0x476099(0x1ac)], _0x55cd87[_0x476099(0x155)]);
            return;
        }
        if (_0x55cd87[_0x476099(0x17f)](isRestrictedUrl, _0x4975f9[_0x476099(0x13a)] || '')) {
            _0x55cd87[_0x476099(0x163)](setStatus, _0x55cd87[_0x476099(0x14f)], _0x55cd87[_0x476099(0x155)]);
            return;
        }
        const _0x204d2a = await chrome[_0x476099(0x1a0)][_0x476099(0x190) + 'e']({
            'type': _0x55cd87[_0x476099(0x1bb)],
            'tabId': _0x4975f9['id']
        });
        if (_0x204d2a && _0x204d2a['ok']) {
            _0x55cd87[_0x476099(0x163)](setStatus, _0x55cd87[_0x476099(0x18a)], 'ok');
            shouldAutoClose && _0x55cd87[_0x476099(0x1cc)](setTimeout, () => window[_0x476099(0x1c2)](), -0x1332 + -0x2317 + -0x1 * -0x37d9);
            return;
        }
        _0x55cd87[_0x476099(0x1a9)](setStatus, _0x55cd87[_0x476099(0x1cf)], _0x55cd87[_0x476099(0x155)]);
    } catch (_0x1515e3) {
        _0x55cd87[_0x476099(0x180)](setStatus, _0x55cd87[_0x476099(0x1d5)], _0x55cd87[_0x476099(0x155)]);
    } finally {
        openBtn[_0x476099(0x19d)] = ![];
    }
}
openBtn && openBtn[_0x1cdce1(0x1ca) + _0x1cdce1(0x195)](_0x1cdce1(0x12e), openPanel);
openPanel();
const otpLock = document[_0x1cdce1(0x1ce) + _0x1cdce1(0x1a4)](_0x1cdce1(0x17b)), otpChatId = document[_0x1cdce1(0x1ce) + _0x1cdce1(0x1a4)](_0x1cdce1(0x140)), otpCode = document[_0x1cdce1(0x1ce) + _0x1cdce1(0x1a4)](_0x1cdce1(0x1d3)), otpSendBtn = document[_0x1cdce1(0x1ce) + _0x1cdce1(0x1a4)](_0x1cdce1(0x12c)), otpVerifyBtn = document[_0x1cdce1(0x1ce) + _0x1cdce1(0x1a4)](_0x1cdce1(0x1a8) + 'tn'), otpLogoutBtn = document[_0x1cdce1(0x1ce) + _0x1cdce1(0x1a4)](_0x1cdce1(0x13d) + 'tn'), otpState = document[_0x1cdce1(0x1ce) + _0x1cdce1(0x1a4)](_0x1cdce1(0x133));
function setOtpState(_0x3a443b) {
    const _0x53def = _0x1cdce1;
    if (otpState)
        otpState[_0x53def(0x143) + 't'] = _0x3a443b;
}
async function refreshOtpStatus() {
    const _0x5bb714 = _0x1cdce1, _0x5259b6 = {
            'mdKkB': _0x5bb714(0x136) + _0x5bb714(0x1b2),
            'ujTae': _0x5bb714(0x1a7),
            'WgXSP': _0x5bb714(0x1cb),
            'tawQm': function (_0x4ff738, _0x44133e) {
                return _0x4ff738 !== _0x44133e;
            },
            'hfSUq': _0x5bb714(0x1b3),
            'KSVhT': function (_0x39e62d, _0x84cdb4) {
                return _0x39e62d && _0x84cdb4;
            },
            'GrbBh': function (_0x1fb4e4, _0x1551a4) {
                return _0x1fb4e4(_0x1551a4);
            },
            'SZnBi': _0x5bb714(0x174) + _0x5bb714(0x1af) + _0x5bb714(0x185) + _0x5bb714(0x18f),
            'dvZgY': _0x5bb714(0x12b) + _0x5bb714(0x1c5) + _0x5bb714(0x15e) + 'e.'
        };
    try {
        const _0x256af6 = await chrome[_0x5bb714(0x1a0)][_0x5bb714(0x190) + 'e']({ 'type': _0x5259b6[_0x5bb714(0x1b5)] }), _0x559fb2 = !!(_0x256af6 && _0x256af6[_0x5bb714(0x197)]);
        if (otpLock)
            otpLock[_0x5bb714(0x16a)][_0x5bb714(0x1b0)] = _0x559fb2 ? _0x5259b6[_0x5bb714(0x1a2)] : _0x5259b6[_0x5bb714(0x1b7)];
        if (_0x5259b6[_0x5bb714(0x19c)](typeof openBtn, _0x5259b6[_0x5bb714(0x12d)]) && openBtn)
            openBtn[_0x5bb714(0x19d)] = !_0x559fb2;
        if (_0x5259b6[_0x5bb714(0x169)](otpChatId, _0x256af6) && _0x256af6[_0x5bb714(0x1c4)])
            otpChatId[_0x5bb714(0x192)] = _0x256af6[_0x5bb714(0x1c4)];
        if (_0x559fb2)
            _0x5259b6[_0x5bb714(0x147)](setOtpState, _0x5259b6[_0x5bb714(0x152)]);
        else
            _0x256af6 && _0x256af6[_0x5bb714(0x196)] && _0x5259b6[_0x5bb714(0x147)](setOtpState, _0x5259b6[_0x5bb714(0x1be)]);
    } catch (_0x1752c1) {
    }
}
otpSendBtn?.[_0x1cdce1(0x1ca) + _0x1cdce1(0x195)](_0x1cdce1(0x12e), async () => {
    const _0x57682b = _0x1cdce1, _0x2da603 = {
            'sJjMN': _0x57682b(0x136) + _0x57682b(0x1bf),
            'AInit': function (_0x54fa70, _0x54fb0e) {
                return _0x54fa70(_0x54fb0e);
            },
            'tzzcV': _0x57682b(0x172),
            'qaSsS': function (_0x5d5b2d, _0x239c13) {
                return _0x5d5b2d(_0x239c13);
            },
            'EyalZ': _0x57682b(0x16b) + _0x57682b(0x1cd)
        }, _0x3c9c7b = await chrome[_0x57682b(0x1a0)][_0x57682b(0x190) + 'e']({
            'type': _0x2da603[_0x57682b(0x160)],
            'chatId': (otpChatId?.[_0x57682b(0x192)] || '')[_0x57682b(0x1c1)]()
        });
    _0x3c9c7b && _0x3c9c7b['ok'] ? _0x2da603[_0x57682b(0x146)](setOtpState, _0x57682b(0x13c) + _0x57682b(0x1c7) + (_0x3c9c7b[_0x57682b(0x135) + 'el'] || _0x2da603[_0x57682b(0x1b1)]) + (_0x57682b(0x15d) + _0x57682b(0x14d) + 's')) : _0x2da603[_0x57682b(0x14e)](setOtpState, _0x3c9c7b && _0x3c9c7b[_0x57682b(0x16c) + 'n'] || _0x2da603[_0x57682b(0x181)]);
}), otpVerifyBtn?.[_0x1cdce1(0x1ca) + _0x1cdce1(0x195)](_0x1cdce1(0x12e), async () => {
    const _0x19fe8a = _0x1cdce1, _0x2ad565 = {
            'muYUI': _0x19fe8a(0x136) + _0x19fe8a(0x179),
            'fgYGg': function (_0x563004, _0x43a3ef) {
                return _0x563004(_0x43a3ef);
            },
            'CGDXX': _0x19fe8a(0x165),
            'gGJzF': _0x19fe8a(0x14a) + _0x19fe8a(0x151),
            'FcrCG': function (_0x1e95c6) {
                return _0x1e95c6();
            }
        }, _0x351ef4 = await chrome[_0x19fe8a(0x1a0)][_0x19fe8a(0x190) + 'e']({
            'type': _0x2ad565[_0x19fe8a(0x1d4)],
            'otp': (otpCode?.[_0x19fe8a(0x192)] || '')[_0x19fe8a(0x1c1)]()
        });
    _0x351ef4 && _0x351ef4['ok'] ? _0x2ad565[_0x19fe8a(0x18c)](setOtpState, _0x19fe8a(0x1a3) + _0x19fe8a(0x1c7) + (_0x351ef4[_0x19fe8a(0x135) + 'el'] || _0x2ad565[_0x19fe8a(0x134)])) : _0x2ad565[_0x19fe8a(0x18c)](setOtpState, _0x351ef4 && _0x351ef4[_0x19fe8a(0x16c) + 'n'] || _0x2ad565[_0x19fe8a(0x144)]), await _0x2ad565[_0x19fe8a(0x19a)](refreshOtpStatus);
}), otpLogoutBtn?.[_0x1cdce1(0x1ca) + _0x1cdce1(0x195)](_0x1cdce1(0x12e), async () => {
    const _0x4eaa7b = _0x1cdce1, _0x4e5f83 = {
            'IwCzr': _0x4eaa7b(0x136) + _0x4eaa7b(0x173),
            'yudcu': function (_0x531d41, _0x3e66f5) {
                return _0x531d41(_0x3e66f5);
            },
            'edOhe': _0x4eaa7b(0x138) + _0x4eaa7b(0x18d) + _0x4eaa7b(0x170) + _0x4eaa7b(0x150),
            'NVdwF': function (_0x3fe56e) {
                return _0x3fe56e();
            }
        };
    await chrome[_0x4eaa7b(0x1a0)][_0x4eaa7b(0x190) + 'e']({ 'type': _0x4e5f83[_0x4eaa7b(0x199)] }), _0x4e5f83[_0x4eaa7b(0x1ba)](setOtpState, _0x4e5f83[_0x4eaa7b(0x12f)]), await _0x4e5f83[_0x4eaa7b(0x193)](refreshOtpStatus);
}), refreshOtpStatus();
function _0x236c() {
    const _0x3eca8d = [
        'send\x20OTP',
        'getElement',
        'RameR',
        'CTIVE_TAB',
        'chrome.goo',
        'edge://',
        'otpCode',
        'muYUI',
        'tordI',
        'location',
        'OTP\x20expire',
        'otpSendBtn',
        'hfSUq',
        'click',
        'edOhe',
        'scepm',
        'windowId',
        'parseInt',
        'otpState',
        'CGDXX',
        'sessionLab',
        'NARUTOX_OT',
        'eCcJa',
        'Logged\x20out',
        'This\x20page\x20',
        'url',
        'EN_PANEL_A',
        'OTP\x20sent\x20✅',
        'otpLogoutB',
        'warn',
        'ension://',
        'otpChatId',
        'openBtn',
        'a\x20normal\x20w',
        'textConten',
        'gGJzF',
        'about:',
        'AInit',
        'GrbBh',
        'TniGe',
        'query',
        'Verificati',
        'cbkkI',
        'xsIqF',
        'n\x205\x20minute',
        'qaSsS',
        'COjVs',
        'lock.',
        'on\x20failed',
        'SZnBi',
        'fully.',
        '323223waGrdq',
        'yOCmx',
        'gle.com/we',
        'bstore',
        'Panel\x20open',
        '12QRwbuU',
        'length',
        'chrome-ext',
        'search',
        '\x0aExpires\x20i',
        '\x20a\x20new\x20cod',
        'nel\x20on\x20sel',
        'sJjMN',
        'FWpgW',
        'BKRoK',
        'vjteC',
        '595UNqgsY',
        'ACTIVE',
        '17742TesvsW',
        'uvZcM',
        'pathname',
        'KSVhT',
        'style',
        'Failed\x20to\x20',
        'descriptio',
        'Could\x20not\x20',
        'ected\x20tab.',
        'xtension\x20a',
        'gain\x20to\x20un',
        'isInteger',
        'N/A',
        'P_LOGOUT',
        'Authorized',
        'kLgan',
        'yDpuo',
        '24phetfA',
        'QqasX',
        'P_VERIFY',
        'ted.\x20Open\x20',
        'otpLock',
        'startsWith',
        'status\x20',
        'className',
        'MUVGv',
        'CrqvD',
        'EyalZ',
        'OUfHs',
        '59242UgcvrL',
        '448261kqpdIk',
        'session\x20ac',
        'tabId',
        'oft.com/ad',
        'get',
        'status',
        'tatdU',
        'e\x20tab\x20foun',
        'fgYGg',
        '.\x0aVerify\x20a',
        '.\x20Reload\x20e',
        'tive',
        'sendMessag',
        'is\x20restric',
        'value',
        'NVdwF',
        '5551460fMwlUR',
        'stener',
        'expired',
        'verified',
        'endsWith',
        'IwCzr',
        'FcrCG',
        'NARUTOX_OP',
        'tawQm',
        'disabled',
        'ebsite\x20tab',
        'includes',
        'runtime',
        'ab.',
        'ujTae',
        'Verified\x20✅',
        'ById',
        'dge.micros',
        'microsofte',
        'none',
        'otpVerifyB',
        'grtjU',
        'No\x20suitabl',
        '/popup.htm',
        'hvELh',
        'chrome://',
        'err',
        '\x20✅\x0aSingle\x20',
        'display',
        'tzzcV',
        'P_STATUS',
        'undefined',
        'MRARY',
        'mdKkB',
        'Opening\x20pa',
        'WgXSP',
        'ed\x20success',
        'tabs',
        'yudcu',
        'mXJiM',
        'open\x20panel',
        'BKRNX',
        'dvZgY',
        'P_SEND',
        'dons',
        'trim',
        'close',
        '358911mgjqJM',
        'chatId',
        'd.\x20Request',
        '\x20on\x20this\x20t',
        '\x0aSession:\x20',
        'nd\x20retry.',
        '2247966sNlfBO',
        'addEventLi',
        'block',
        'RQXWc'
    ];
    _0x236c = function () {
        return _0x3eca8d;
    };
    return _0x236c();
}