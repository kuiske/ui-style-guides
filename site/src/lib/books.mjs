// The 33 guides. `short` is the exact name used in the notes' Sources lines.
const list = [
  ['Lisa UI Guidelines (1983)', 1983, 'Lisa UI Guidelines', 'Apple Lisa'],
  ['Apple II HIG (1985)', 1985, 'Apple II Human Interface Guidelines (pre-release)', 'Apple II'],
  ['Apple Desktop Interface (1987)', 1987, 'Apple Human Interface Guidelines: The Apple Desktop Interface', 'Macintosh'],
  ['NeXTstep Concepts (1990)', 1990, 'NeXTstep Concepts', 'NeXT'],
  ['OPEN LOOK Style Guidelines (1990)', 1990, 'OPEN LOOK Graphical User Interface Application Style Guidelines', 'Unix (Sun)'],
  ['Amiga Style Guide (1991)', 1991, 'Amiga User Interface Style Guide', 'Amiga'],
  ['IBM CUA (1993)', 1993, 'Object-Oriented Interface Design: IBM Common User Access Guidelines', 'IBM (OS/2)'],
  ['OSF/Motif Style Guide 1.2 (1993)', 1993, 'OSF/Motif Style Guide, Release 1.2', 'Unix (Motif)'],
  ['Macintosh HIG (1995)', 1995, 'Macintosh Human Interface Guidelines', 'Macintosh'],
  ['NeXTSTEP 3.3 UI Guidelines (1995)', 1995, 'NeXTSTEP User Interface Guidelines, Release 3.3', 'NeXT'],
  ['Windows 95 Interface Guidelines (1995)', 1995, 'The Windows Interface Guidelines: A Guide for Designing Software (preliminary)', 'Windows 95'],
  ['CDE Style Guide (1996)', 1996, 'Common Desktop Environment Style Guide and Certification Checklist', 'Unix (CDE)'],
  ['Newton 2.0 UI Guidelines (1996)', 1996, 'Newton 2.0 User Interface Guidelines', 'Newton'],
  ['OpenStep UI Guidelines (1996)', 1996, 'OpenStep User Interface Guidelines', 'OpenStep'],
  ['SGI Indigo Magic (1996)', 1996, 'Indigo Magic User Interface Guidelines', 'SGI IRIX'],
  ['Mac OS 8 HIG (1997)', 1997, 'Mac OS 8 Human Interface Guidelines', 'Macintosh'],
  ['Nokia 9110 Communicator (1999)', 1999, 'The User Interface of the Nokia 9110 Communicator', 'Nokia Communicator'],
  ['Windows User Experience (1999)', 1999, 'Microsoft Windows User Experience: Official Guidelines for User Interface Developers and Designers', 'Windows 98/2000'],
  ['BlackBerry Handheld (2003)', 2003, 'BlackBerry Wireless Handheld User Interface Style Guide', 'BlackBerry'],
  ['Palm OS UI Guidelines (2003)', 2003, 'Palm OS User Interface Guidelines', 'Palm OS'],
  ['Zen of Palm (2003)', 2003, 'Zen of Palm', 'Palm OS'],
  ['GNOME HIG 2.0 (2004)', 2004, 'GNOME Human Interface Guidelines 2.0', 'GNOME'],
  ['Nokia 7710 / Series 90 (2004)', 2004, 'Nokia Series 90 UI Style Guide (Nokia 7710)', 'Nokia Series 90'],
  ['Nokia Series 80 (2004)', 2004, 'Series 80 UI Style Guide', 'Nokia Series 80'],
  ['Nokia S60 (2005)', 2005, 'S60 UI Style Guide', 'Nokia S60'],
  ['Office 2007 UI Guidelines (2006)', 2006, '2007 Microsoft Office System User Interface Design Guidelines', 'Microsoft Office'],
  ['Apple HIG, Mac OS X (2009)', 2009, 'Apple Human Interface Guidelines', 'Mac OS X'],
  ['Hildon 2.2 / Maemo (2009)', 2009, 'Hildon 2.2 UI Style Guide', 'Maemo'],
  ['Sony Ericsson UI Rulebook (2009)', 2009, 'Sony Ericsson UI Rulebook', 'Sony Ericsson phones'],
  ['Nokia Series 40 (2010)', 2010, 'Series 40 UI Style Guide', 'Nokia Series 40'],
  ['iOS HIG (2011)', 2011, 'iOS Human Interface Guidelines (2011)', 'iOS'],
  ['iOS HIG (2014)', 2014, 'iOS Human Interface Guidelines (2014)', 'iOS'],
  ['BlackBerry 10 (2015)', 2015, 'BlackBerry 10 UI Guidelines', 'BlackBerry 10'],
];

// Platform families. Colour marks the family wherever a guide is named; the
// name is always printed too, so colour is never the only way to tell.
export const families = [
  { key: 'apple', label: 'Apple' },
  { key: 'next', label: 'NeXT and OpenStep' },
  { key: 'pc', label: 'IBM and Microsoft' },
  { key: 'unix', label: 'Unix and Linux desktops' },
  { key: 'amiga', label: 'Amiga' },
  { key: 'handheld', label: 'Handheld and phone makers' },
];
const familyOf = (short) =>
  /^(Lisa|Apple|Macintosh|Mac OS|Newton|iOS)/.test(short) ? 'apple'
  : /^(NeXT|OpenStep)/.test(short) ? 'next'
  : /^(IBM|Windows|Office)/.test(short) ? 'pc'
  : /^(OPEN LOOK|OSF|CDE|SGI|GNOME)/.test(short) ? 'unix'
  : /^Amiga/.test(short) ? 'amiga'
  : 'handheld';

export const books = list.map(([short, year, title, platform]) => ({
  family: familyOf(short),
  short,
  year,
  title,
  platform,
  name: short.replace(/ \(\d{4}\)$/, ''),
  slug: short.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
}));

export const bookByShort = new Map(books.map((b) => [b.short, b]));

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// Longest first, so "iOS HIG (2011)" can never be shadowed by a shorter name.
export const bookPattern = new RegExp(
  [...books].sort((a, b) => b.short.length - a.short.length).map((b) => escape(b.short)).join('|'),
  'g',
);

export const familyByKey = new Map(families.map((f) => [f.key, f]));
