// Hana UI icons. 생성 파일: packages/ui/scripts/build-icons.mjs. 손으로 고치지 않는다.
import Foundation

public enum HIconWeight: String, CaseIterable, Sendable, Hashable {
    case regular
    case bold
    case fill
}

public enum HIconName: String, CaseIterable, Sendable, Hashable {
    case arrowLeft = "arrow-left"
    case arrowRight = "arrow-right"
    case arrowUp = "arrow-up"
    case arrowDown = "arrow-down"
    case arrowUpLeft = "arrow-up-left"
    case arrowUpRight = "arrow-up-right"
    case chevronLeft = "chevron-left"
    case chevronRight = "chevron-right"
    case chevronUp = "chevron-up"
    case chevronDown = "chevron-down"
    case chevronUpDown = "chevron-up-down"
    case externalLink = "external-link"
    case expand = "expand"
    case collapse = "collapse"
    case reply = "reply"
    case forward = "forward"
    case undo = "undo"
    case redo = "redo"
    case refresh = "refresh"
    case reset = "reset"
    case `repeat` = "repeat"
    case branch = "branch"
    case dragHandle = "drag-handle"
    case add = "add"
    case remove = "remove"
    case close = "close"
    case check = "check"
    case checkDouble = "check-double"
    case search = "search"
    case edit = "edit"
    case compose = "compose"
    case delete = "delete"
    case deleteSweep = "delete-sweep"
    case copy = "copy"
    case cut = "cut"
    case paste = "paste"
    case clipboardCheck = "clipboard-check"
    case save = "save"
    case download = "download"
    case upload = "upload"
    case share = "share"
    case send = "send"
    case attach = "attach"
    case link = "link"
    case moreHorizontal = "more-horizontal"
    case moreVertical = "more-vertical"
    case menu = "menu"
    case menuOpen = "menu-open"
    case filter = "filter"
    case sliders = "sliders"
    case slidersHorizontal = "sliders-horizontal"
    case logIn = "log-in"
    case logOut = "log-out"
    case archive = "archive"
    case play = "play"
    case pause = "pause"
    case stop = "stop"
    case playCircle = "play-circle"
    case stopCircle = "stop-circle"
    case fastForward = "fast-forward"
    case rewind = "rewind"
    case star = "star"
    case bookmark = "bookmark"
    case pin = "pin"
    case heart = "heart"
    case eye = "eye"
    case eyeOff = "eye-off"
    case lock = "lock"
    case unlock = "unlock"
    case key = "key"
    case power = "power"
    case info = "info"
    case help = "help"
    case warning = "warning"
    case warningCircle = "warning-circle"
    case warningOctagon = "warning-octagon"
    case checkCircle = "check-circle"
    case xCircle = "x-circle"
    case minusCircle = "minus-circle"
    case plusCircle = "plus-circle"
    case circle = "circle"
    case prohibit = "prohibit"
    case spinner = "spinner"
    case shieldCheck = "shield-check"
    case shieldWarning = "shield-warning"
    case home = "home"
    case settings = "settings"
    case bell = "bell"
    case bellOff = "bell-off"
    case calendar = "calendar"
    case calendarCheck = "calendar-check"
    case calendarPlus = "calendar-plus"
    case calendarX = "calendar-x"
    case clock = "clock"
    case timer = "timer"
    case history = "history"
    case user = "user"
    case userCircle = "user-circle"
    case users = "users"
    case chat = "chat"
    case chatSquare = "chat-square"
    case chatDashed = "chat-dashed"
    case chats = "chats"
    case chatText = "chat-text"
    case file = "file"
    case fileText = "file-text"
    case folder = "folder"
    case image = "image"
    case images = "images"
    case camera = "camera"
    case video = "video"
    case film = "film"
    case filmSlate = "film-slate"
    case monitorPlay = "monitor-play"
    case tv = "tv"
    case monitor = "monitor"
    case desktop = "desktop"
    case phone = "phone"
    case phoneOff = "phone-off"
    case microphone = "microphone"
    case microphoneOff = "microphone-off"
    case volume = "volume"
    case volumeOff = "volume-off"
    case waveform = "waveform"
    case broadcast = "broadcast"
    case rss = "rss"
    case megaphone = "megaphone"
    case inbox = "inbox"
    case mail = "mail"
    case mailOpen = "mail-open"
    case bookOpen = "book-open"
    case lightbulb = "lightbulb"
    case lightning = "lightning"
    case flame = "flame"
    case snowflake = "snowflake"
    case wind = "wind"
    case drop = "drop"
    case thermometer = "thermometer"
    case sun = "sun"
    case moon = "moon"
    case sparkle = "sparkle"
    case robot = "robot"
    case cpu = "cpu"
    case database = "database"
    case hardDrive = "hard-drive"
    case hardDrives = "hard-drives"
    case router = "router"
    case plug = "plug"
    case battery = "battery"
    case wifi = "wifi"
    case wifiOff = "wifi-off"
    case cloudDownload = "cloud-download"
    case cloudOff = "cloud-off"
    case globe = "globe"
    case compass = "compass"
    case crosshair = "crosshair"
    case mapPin = "map-pin"
    case radar = "radar"
    case activity = "activity"
    case heartbeat = "heartbeat"
    case chartPie = "chart-pie"
    case chartBar = "chart-bar"
    case chartLine = "chart-line"
    case grid = "grid"
    case gridNine = "grid-nine"
    case listChecks = "list-checks"
    case listBullets = "list-bullets"
    case rows = "rows"
    case crown = "crown"
    case flask = "flask"
    case gavel = "gavel"
    case vote = "vote"
    case tag = "tag"
    case briefcase = "briefcase"
    case wallet = "wallet"
    case package = "package"
    case puzzle = "puzzle"
    case wrench = "wrench"
    case hand = "hand"
    case handTap = "hand-tap"
    case keyboard = "keyboard"
    case translate = "translate"
    case confetti = "confetti"
    case forkKnife = "fork-knife"
    case pictureInPicture = "picture-in-picture"
    case systemUpdate = "system-update"
    case car = "car"
    case taxi = "taxi"
    case bus = "bus"
    case train = "train"
    case subway = "subway"
    case tram = "tram"
    case airplane = "airplane"
    case bicycle = "bicycle"
    case motorcycle = "motorcycle"
    case boat = "boat"
    case walk = "walk"
    case run = "run"
    case ski = "ski"
    case shareIos = "share-ios"
    case sort = "sort"
    case calendarDots = "calendar-dots"
    case note = "note"
    case code = "code"
    case terminal = "terminal"
    case imageBroken = "image-broken"

    public func assetName(weight: HIconWeight = .regular) -> String {
        weight == .regular ? "ui/\(rawValue)" : "ui/\(rawValue)-\(weight.rawValue)"
    }

    public static func resolve(_ query: String) -> HIconName? {
        let key = query.trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
        if let direct = HIconName(rawValue: key) { return direct }
        return aliasLookup[key]
    }

    private static let aliasLookup: [String: HIconName] = {
        var map: [String: HIconName] = [:]
        map.reserveCapacity(703)
        if map["arrow-left"] == nil { map["arrow-left"] = .arrowLeft }
        if map["arrowleft"] == nil { map["arrowleft"] = .arrowLeft }
        if map["arrowback"] == nil { map["arrowback"] = .arrowLeft }
        if map["arrow-right"] == nil { map["arrow-right"] = .arrowRight }
        if map["arrowright"] == nil { map["arrowright"] = .arrowRight }
        if map["arrowforward"] == nil { map["arrowforward"] = .arrowRight }
        if map["arrow-up"] == nil { map["arrow-up"] = .arrowUp }
        if map["arrowup"] == nil { map["arrowup"] = .arrowUp }
        if map["arrowupward"] == nil { map["arrowupward"] = .arrowUp }
        if map["arrow-down"] == nil { map["arrow-down"] = .arrowDown }
        if map["arrowdown"] == nil { map["arrowdown"] = .arrowDown }
        if map["arrowdownward"] == nil { map["arrowdownward"] = .arrowDown }
        if map["arrow-up-left"] == nil { map["arrow-up-left"] = .arrowUpLeft }
        if map["northwest"] == nil { map["northwest"] = .arrowUpLeft }
        if map["arrow-up-right"] == nil { map["arrow-up-right"] = .arrowUpRight }
        if map["chevron-left"] == nil { map["chevron-left"] = .chevronLeft }
        if map["caret-left"] == nil { map["caret-left"] = .chevronLeft }
        if map["chevronleft"] == nil { map["chevronleft"] = .chevronLeft }
        if map["keyboardarrowleft"] == nil { map["keyboardarrowleft"] = .chevronLeft }
        if map["caretleft"] == nil { map["caretleft"] = .chevronLeft }
        if map["chevron-right"] == nil { map["chevron-right"] = .chevronRight }
        if map["caret-right"] == nil { map["caret-right"] = .chevronRight }
        if map["chevronright"] == nil { map["chevronright"] = .chevronRight }
        if map["keyboardarrowright"] == nil { map["keyboardarrowright"] = .chevronRight }
        if map["caretright"] == nil { map["caretright"] = .chevronRight }
        if map["chevron-up"] == nil { map["chevron-up"] = .chevronUp }
        if map["caret-up"] == nil { map["caret-up"] = .chevronUp }
        if map["chevronup"] == nil { map["chevronup"] = .chevronUp }
        if map["expandless"] == nil { map["expandless"] = .chevronUp }
        if map["caretup"] == nil { map["caretup"] = .chevronUp }
        if map["chevron-down"] == nil { map["chevron-down"] = .chevronDown }
        if map["caret-down"] == nil { map["caret-down"] = .chevronDown }
        if map["chevrondown"] == nil { map["chevrondown"] = .chevronDown }
        if map["expandmore"] == nil { map["expandmore"] = .chevronDown }
        if map["keyboardarrowdown"] == nil { map["keyboardarrowdown"] = .chevronDown }
        if map["caretdown"] == nil { map["caretdown"] = .chevronDown }
        if map["chevron-up-down"] == nil { map["chevron-up-down"] = .chevronUpDown }
        if map["caret-up-down"] == nil { map["caret-up-down"] = .chevronUpDown }
        if map["chevronsupdown"] == nil { map["chevronsupdown"] = .chevronUpDown }
        if map["caretupdown"] == nil { map["caretupdown"] = .chevronUpDown }
        if map["external-link"] == nil { map["external-link"] = .externalLink }
        if map["arrow-square-out"] == nil { map["arrow-square-out"] = .externalLink }
        if map["externallink"] == nil { map["externallink"] = .externalLink }
        if map["openinnew"] == nil { map["openinnew"] = .externalLink }
        if map["arrowsquareout"] == nil { map["arrowsquareout"] = .externalLink }
        if map["expand"] == nil { map["expand"] = .expand }
        if map["arrows-out-simple"] == nil { map["arrows-out-simple"] = .expand }
        if map["openinfull"] == nil { map["openinfull"] = .expand }
        if map["fullscreen"] == nil { map["fullscreen"] = .expand }
        if map["maximize"] == nil { map["maximize"] = .expand }
        if map["collapse"] == nil { map["collapse"] = .collapse }
        if map["arrows-in-simple"] == nil { map["arrows-in-simple"] = .collapse }
        if map["fullscreenexit"] == nil { map["fullscreenexit"] = .collapse }
        if map["minimize"] == nil { map["minimize"] = .collapse }
        if map["reply"] == nil { map["reply"] = .reply }
        if map["arrow-bend-up-left"] == nil { map["arrow-bend-up-left"] = .reply }
        if map["reply"] == nil { map["reply"] = .reply }
        if map["forward"] == nil { map["forward"] = .forward }
        if map["arrow-bend-up-right"] == nil { map["arrow-bend-up-right"] = .forward }
        if map["forward"] == nil { map["forward"] = .forward }
        if map["undo"] == nil { map["undo"] = .undo }
        if map["arrow-u-up-left"] == nil { map["arrow-u-up-left"] = .undo }
        if map["undo"] == nil { map["undo"] = .undo }
        if map["undo2"] == nil { map["undo2"] = .undo }
        if map["redo"] == nil { map["redo"] = .redo }
        if map["arrow-u-up-right"] == nil { map["arrow-u-up-right"] = .redo }
        if map["redo"] == nil { map["redo"] = .redo }
        if map["refresh"] == nil { map["refresh"] = .refresh }
        if map["arrow-clockwise"] == nil { map["arrow-clockwise"] = .refresh }
        if map["refreshcw"] == nil { map["refreshcw"] = .refresh }
        if map["refresh"] == nil { map["refresh"] = .refresh }
        if map["arrowclockwise"] == nil { map["arrowclockwise"] = .refresh }
        if map["reset"] == nil { map["reset"] = .reset }
        if map["arrow-counter-clockwise"] == nil { map["arrow-counter-clockwise"] = .reset }
        if map["rotateccw"] == nil { map["rotateccw"] = .reset }
        if map["replay"] == nil { map["replay"] = .reset }
        if map["restartalt"] == nil { map["restartalt"] = .reset }
        if map["restore"] == nil { map["restore"] = .reset }
        if map["archiverestore"] == nil { map["archiverestore"] = .reset }
        if map["arrowcounterclockwise"] == nil { map["arrowcounterclockwise"] = .reset }
        if map["repeat"] == nil { map["repeat"] = .`repeat` }
        if map["repeat2"] == nil { map["repeat2"] = .`repeat` }
        if map["branch"] == nil { map["branch"] = .branch }
        if map["git-branch"] == nil { map["git-branch"] = .branch }
        if map["gitbranch"] == nil { map["gitbranch"] = .branch }
        if map["callsplit"] == nil { map["callsplit"] = .branch }
        if map["altroute"] == nil { map["altroute"] = .branch }
        if map["drag-handle"] == nil { map["drag-handle"] = .dragHandle }
        if map["dots-six-vertical"] == nil { map["dots-six-vertical"] = .dragHandle }
        if map["dragindicator"] == nil { map["dragindicator"] = .dragHandle }
        if map["gripvertical"] == nil { map["gripvertical"] = .dragHandle }
        if map["add"] == nil { map["add"] = .add }
        if map["plus"] == nil { map["plus"] = .add }
        if map["plus"] == nil { map["plus"] = .add }
        if map["add"] == nil { map["add"] = .add }
        if map["remove"] == nil { map["remove"] = .remove }
        if map["minus"] == nil { map["minus"] = .remove }
        if map["minus"] == nil { map["minus"] = .remove }
        if map["minusicon"] == nil { map["minusicon"] = .remove }
        if map["remove"] == nil { map["remove"] = .remove }
        if map["close"] == nil { map["close"] = .close }
        if map["x"] == nil { map["x"] = .close }
        if map["x"] == nil { map["x"] = .close }
        if map["close"] == nil { map["close"] = .close }
        if map["xicon"] == nil { map["xicon"] = .close }
        if map["check"] == nil { map["check"] = .check }
        if map["check"] == nil { map["check"] = .check }
        if map["done"] == nil { map["done"] = .check }
        if map["checkicon"] == nil { map["checkicon"] = .check }
        if map["check-double"] == nil { map["check-double"] = .checkDouble }
        if map["checks"] == nil { map["checks"] = .checkDouble }
        if map["checkcheck"] == nil { map["checkcheck"] = .checkDouble }
        if map["doneall"] == nil { map["doneall"] = .checkDouble }
        if map["search"] == nil { map["search"] = .search }
        if map["magnifying-glass"] == nil { map["magnifying-glass"] = .search }
        if map["search"] == nil { map["search"] = .search }
        if map["searchicon"] == nil { map["searchicon"] = .search }
        if map["magnifyingglass"] == nil { map["magnifyingglass"] = .search }
        if map["edit"] == nil { map["edit"] = .edit }
        if map["pencil-simple"] == nil { map["pencil-simple"] = .edit }
        if map["pencil"] == nil { map["pencil"] = .edit }
        if map["edit"] == nil { map["edit"] = .edit }
        if map["pencilsimple"] == nil { map["pencilsimple"] = .edit }
        if map["compose"] == nil { map["compose"] = .compose }
        if map["note-pencil"] == nil { map["note-pencil"] = .compose }
        if map["squarepen"] == nil { map["squarepen"] = .compose }
        if map["editnote"] == nil { map["editnote"] = .compose }
        if map["delete"] == nil { map["delete"] = .delete }
        if map["trash"] == nil { map["trash"] = .delete }
        if map["trash"] == nil { map["trash"] = .delete }
        if map["trash2"] == nil { map["trash2"] = .delete }
        if map["delete"] == nil { map["delete"] = .delete }
        if map["delete-sweep"] == nil { map["delete-sweep"] = .deleteSweep }
        if map["broom"] == nil { map["broom"] = .deleteSweep }
        if map["deletesweep"] == nil { map["deletesweep"] = .deleteSweep }
        if map["clear"] == nil { map["clear"] = .deleteSweep }
        if map["copy"] == nil { map["copy"] = .copy }
        if map["copy"] == nil { map["copy"] = .copy }
        if map["contentcopy"] == nil { map["contentcopy"] = .copy }
        if map["cut"] == nil { map["cut"] = .cut }
        if map["scissors"] == nil { map["scissors"] = .cut }
        if map["scissors"] == nil { map["scissors"] = .cut }
        if map["contentcut"] == nil { map["contentcut"] = .cut }
        if map["paste"] == nil { map["paste"] = .paste }
        if map["clipboard"] == nil { map["clipboard"] = .paste }
        if map["contentpaste"] == nil { map["contentpaste"] = .paste }
        if map["clipboard"] == nil { map["clipboard"] = .paste }
        if map["clipboard-check"] == nil { map["clipboard-check"] = .clipboardCheck }
        if map["clipboard-text"] == nil { map["clipboard-text"] = .clipboardCheck }
        if map["clipboardcheck"] == nil { map["clipboardcheck"] = .clipboardCheck }
        if map["factcheck"] == nil { map["factcheck"] = .clipboardCheck }
        if map["save"] == nil { map["save"] = .save }
        if map["floppy-disk"] == nil { map["floppy-disk"] = .save }
        if map["save"] == nil { map["save"] = .save }
        if map["download"] == nil { map["download"] = .download }
        if map["download-simple"] == nil { map["download-simple"] = .download }
        if map["download"] == nil { map["download"] = .download }
        if map["downloadsimple"] == nil { map["downloadsimple"] = .download }
        if map["upload"] == nil { map["upload"] = .upload }
        if map["upload-simple"] == nil { map["upload-simple"] = .upload }
        if map["upload"] == nil { map["upload"] = .upload }
        if map["uploadsimple"] == nil { map["uploadsimple"] = .upload }
        if map["share"] == nil { map["share"] = .share }
        if map["share-network"] == nil { map["share-network"] = .share }
        if map["share2"] == nil { map["share2"] = .share }
        if map["sharenetwork"] == nil { map["sharenetwork"] = .share }
        if map["send"] == nil { map["send"] = .send }
        if map["paper-plane-right"] == nil { map["paper-plane-right"] = .send }
        if map["send"] == nil { map["send"] = .send }
        if map["attach"] == nil { map["attach"] = .attach }
        if map["paperclip"] == nil { map["paperclip"] = .attach }
        if map["paperclip"] == nil { map["paperclip"] = .attach }
        if map["attachfile"] == nil { map["attachfile"] = .attach }
        if map["link"] == nil { map["link"] = .link }
        if map["link"] == nil { map["link"] = .link }
        if map["link2"] == nil { map["link2"] = .link }
        if map["more-horizontal"] == nil { map["more-horizontal"] = .moreHorizontal }
        if map["dots-three"] == nil { map["dots-three"] = .moreHorizontal }
        if map["ellipsis"] == nil { map["ellipsis"] = .moreHorizontal }
        if map["morehoriz"] == nil { map["morehoriz"] = .moreHorizontal }
        if map["dotsthree"] == nil { map["dotsthree"] = .moreHorizontal }
        if map["more-vertical"] == nil { map["more-vertical"] = .moreVertical }
        if map["dots-three-vertical"] == nil { map["dots-three-vertical"] = .moreVertical }
        if map["ellipsisvertical"] == nil { map["ellipsisvertical"] = .moreVertical }
        if map["morevert"] == nil { map["morevert"] = .moreVertical }
        if map["menu"] == nil { map["menu"] = .menu }
        if map["list"] == nil { map["list"] = .menu }
        if map["menu"] == nil { map["menu"] = .menu }
        if map["list"] == nil { map["list"] = .menu }
        if map["menu-open"] == nil { map["menu-open"] = .menuOpen }
        if map["sidebar-simple"] == nil { map["sidebar-simple"] = .menuOpen }
        if map["menuopen"] == nil { map["menuopen"] = .menuOpen }
        if map["panelleft"] == nil { map["panelleft"] = .menuOpen }
        if map["panellefticon"] == nil { map["panellefticon"] = .menuOpen }
        if map["panelleftopen"] == nil { map["panelleftopen"] = .menuOpen }
        if map["panelleftclose"] == nil { map["panelleftclose"] = .menuOpen }
        if map["viewsidebar"] == nil { map["viewsidebar"] = .menuOpen }
        if map["filter"] == nil { map["filter"] = .filter }
        if map["funnel"] == nil { map["funnel"] = .filter }
        if map["filter"] == nil { map["filter"] = .filter }
        if map["filteralt"] == nil { map["filteralt"] = .filter }
        if map["sliders"] == nil { map["sliders"] = .sliders }
        if map["sliders"] == nil { map["sliders"] = .sliders }
        if map["tune"] == nil { map["tune"] = .sliders }
        if map["sliders-horizontal"] == nil { map["sliders-horizontal"] = .slidersHorizontal }
        if map["slidershorizontal"] == nil { map["slidershorizontal"] = .slidersHorizontal }
        if map["settings2"] == nil { map["settings2"] = .slidersHorizontal }
        if map["log-in"] == nil { map["log-in"] = .logIn }
        if map["sign-in"] == nil { map["sign-in"] = .logIn }
        if map["login"] == nil { map["login"] = .logIn }
        if map["login"] == nil { map["login"] = .logIn }
        if map["log-out"] == nil { map["log-out"] = .logOut }
        if map["sign-out"] == nil { map["sign-out"] = .logOut }
        if map["logout"] == nil { map["logout"] = .logOut }
        if map["logout"] == nil { map["logout"] = .logOut }
        if map["archive"] == nil { map["archive"] = .archive }
        if map["archive"] == nil { map["archive"] = .archive }
        if map["play"] == nil { map["play"] = .play }
        if map["play"] == nil { map["play"] = .play }
        if map["playarrow"] == nil { map["playarrow"] = .play }
        if map["pause"] == nil { map["pause"] = .pause }
        if map["pause"] == nil { map["pause"] = .pause }
        if map["stop"] == nil { map["stop"] = .stop }
        if map["stop"] == nil { map["stop"] = .stop }
        if map["square"] == nil { map["square"] = .stop }
        if map["play-circle"] == nil { map["play-circle"] = .playCircle }
        if map["playcircleoutline"] == nil { map["playcircleoutline"] = .playCircle }
        if map["stop-circle"] == nil { map["stop-circle"] = .stopCircle }
        if map["stopcircle"] == nil { map["stopcircle"] = .stopCircle }
        if map["fast-forward"] == nil { map["fast-forward"] = .fastForward }
        if map["fastforward"] == nil { map["fastforward"] = .fastForward }
        if map["rewind"] == nil { map["rewind"] = .rewind }
        if map["rewind"] == nil { map["rewind"] = .rewind }
        if map["fastrewind"] == nil { map["fastrewind"] = .rewind }
        if map["star"] == nil { map["star"] = .star }
        if map["star"] == nil { map["star"] = .star }
        if map["starborder"] == nil { map["starborder"] = .star }
        if map["bookmark"] == nil { map["bookmark"] = .bookmark }
        if map["bookmark-simple"] == nil { map["bookmark-simple"] = .bookmark }
        if map["bookmark"] == nil { map["bookmark"] = .bookmark }
        if map["bookmarksimple"] == nil { map["bookmarksimple"] = .bookmark }
        if map["bookmarkborder"] == nil { map["bookmarkborder"] = .bookmark }
        if map["pin"] == nil { map["pin"] = .pin }
        if map["push-pin"] == nil { map["push-pin"] = .pin }
        if map["pin"] == nil { map["pin"] = .pin }
        if map["pushpin"] == nil { map["pushpin"] = .pin }
        if map["pinoutlined"] == nil { map["pinoutlined"] = .pin }
        if map["heart"] == nil { map["heart"] = .heart }
        if map["favorite"] == nil { map["favorite"] = .heart }
        if map["favoriteborder"] == nil { map["favoriteborder"] = .heart }
        if map["heart"] == nil { map["heart"] = .heart }
        if map["eye"] == nil { map["eye"] = .eye }
        if map["eye"] == nil { map["eye"] = .eye }
        if map["visibility"] == nil { map["visibility"] = .eye }
        if map["eye-off"] == nil { map["eye-off"] = .eyeOff }
        if map["eye-slash"] == nil { map["eye-slash"] = .eyeOff }
        if map["eyeoff"] == nil { map["eyeoff"] = .eyeOff }
        if map["visibilityoff"] == nil { map["visibilityoff"] = .eyeOff }
        if map["lock"] == nil { map["lock"] = .lock }
        if map["lock"] == nil { map["lock"] = .lock }
        if map["unlock"] == nil { map["unlock"] = .unlock }
        if map["lock-open"] == nil { map["lock-open"] = .unlock }
        if map["unlock"] == nil { map["unlock"] = .unlock }
        if map["lockopen"] == nil { map["lockopen"] = .unlock }
        if map["key"] == nil { map["key"] = .key }
        if map["key"] == nil { map["key"] = .key }
        if map["keyround"] == nil { map["keyround"] = .key }
        if map["power"] == nil { map["power"] = .power }
        if map["power"] == nil { map["power"] = .power }
        if map["info"] == nil { map["info"] = .info }
        if map["info"] == nil { map["info"] = .info }
        if map["infoicon"] == nil { map["infoicon"] = .info }
        if map["help"] == nil { map["help"] = .help }
        if map["question"] == nil { map["question"] = .help }
        if map["questionmark"] == nil { map["questionmark"] = .help }
        if map["helpcircle"] == nil { map["helpcircle"] = .help }
        if map["help"] == nil { map["help"] = .help }
        if map["warning"] == nil { map["warning"] = .warning }
        if map["trianglealert"] == nil { map["trianglealert"] = .warning }
        if map["alerttriangle"] == nil { map["alerttriangle"] = .warning }
        if map["warning"] == nil { map["warning"] = .warning }
        if map["warning-circle"] == nil { map["warning-circle"] = .warningCircle }
        if map["alertcircle"] == nil { map["alertcircle"] = .warningCircle }
        if map["circlealert"] == nil { map["circlealert"] = .warningCircle }
        if map["erroroutline"] == nil { map["erroroutline"] = .warningCircle }
        if map["error"] == nil { map["error"] = .warningCircle }
        if map["warning-octagon"] == nil { map["warning-octagon"] = .warningOctagon }
        if map["octagonx"] == nil { map["octagonx"] = .warningOctagon }
        if map["octagonxicon"] == nil { map["octagonxicon"] = .warningOctagon }
        if map["report"] == nil { map["report"] = .warningOctagon }
        if map["check-circle"] == nil { map["check-circle"] = .checkCircle }
        if map["checkcircle"] == nil { map["checkcircle"] = .checkCircle }
        if map["checkcircle2"] == nil { map["checkcircle2"] = .checkCircle }
        if map["circlecheck"] == nil { map["circlecheck"] = .checkCircle }
        if map["circlecheckicon"] == nil { map["circlecheckicon"] = .checkCircle }
        if map["taskalt"] == nil { map["taskalt"] = .checkCircle }
        if map["x-circle"] == nil { map["x-circle"] = .xCircle }
        if map["circlex"] == nil { map["circlex"] = .xCircle }
        if map["cancel"] == nil { map["cancel"] = .xCircle }
        if map["xcircle"] == nil { map["xcircle"] = .xCircle }
        if map["minus-circle"] == nil { map["minus-circle"] = .minusCircle }
        if map["removecircleoutline"] == nil { map["removecircleoutline"] = .minusCircle }
        if map["plus-circle"] == nil { map["plus-circle"] = .plusCircle }
        if map["addcircle"] == nil { map["addcircle"] = .plusCircle }
        if map["circle"] == nil { map["circle"] = .circle }
        if map["circle"] == nil { map["circle"] = .circle }
        if map["circleicon"] == nil { map["circleicon"] = .circle }
        if map["radiobuttonunchecked"] == nil { map["radiobuttonunchecked"] = .circle }
        if map["prohibit"] == nil { map["prohibit"] = .prohibit }
        if map["circleslash"] == nil { map["circleslash"] = .prohibit }
        if map["block"] == nil { map["block"] = .prohibit }
        if map["circleoff"] == nil { map["circleoff"] = .prohibit }
        if map["ban"] == nil { map["ban"] = .prohibit }
        if map["spinner"] == nil { map["spinner"] = .spinner }
        if map["circle-notch"] == nil { map["circle-notch"] = .spinner }
        if map["loader2"] == nil { map["loader2"] = .spinner }
        if map["loadercircle"] == nil { map["loadercircle"] = .spinner }
        if map["loader2icon"] == nil { map["loader2icon"] = .spinner }
        if map["circlenotch"] == nil { map["circlenotch"] = .spinner }
        if map["shield-check"] == nil { map["shield-check"] = .shieldCheck }
        if map["verifieduser"] == nil { map["verifieduser"] = .shieldCheck }
        if map["shieldcheck"] == nil { map["shieldcheck"] = .shieldCheck }
        if map["shield-warning"] == nil { map["shield-warning"] = .shieldWarning }
        if map["shieldalert"] == nil { map["shieldalert"] = .shieldWarning }
        if map["home"] == nil { map["home"] = .home }
        if map["house"] == nil { map["house"] = .home }
        if map["home"] == nil { map["home"] = .home }
        if map["house"] == nil { map["house"] = .home }
        if map["settings"] == nil { map["settings"] = .settings }
        if map["gear"] == nil { map["gear"] = .settings }
        if map["settings"] == nil { map["settings"] = .settings }
        if map["gear"] == nil { map["gear"] = .settings }
        if map["bell"] == nil { map["bell"] = .bell }
        if map["bell"] == nil { map["bell"] = .bell }
        if map["notifications"] == nil { map["notifications"] = .bell }
        if map["bell-off"] == nil { map["bell-off"] = .bellOff }
        if map["bell-slash"] == nil { map["bell-slash"] = .bellOff }
        if map["belloff"] == nil { map["belloff"] = .bellOff }
        if map["notificationsoff"] == nil { map["notificationsoff"] = .bellOff }
        if map["calendar"] == nil { map["calendar"] = .calendar }
        if map["calendar"] == nil { map["calendar"] = .calendar }
        if map["event"] == nil { map["event"] = .calendar }
        if map["calendarmonth"] == nil { map["calendarmonth"] = .calendar }
        if map["calendar-check"] == nil { map["calendar-check"] = .calendarCheck }
        if map["calendarcheck"] == nil { map["calendarcheck"] = .calendarCheck }
        if map["eventavailable"] == nil { map["eventavailable"] = .calendarCheck }
        if map["calendar-plus"] == nil { map["calendar-plus"] = .calendarPlus }
        if map["calendarplus"] == nil { map["calendarplus"] = .calendarPlus }
        if map["calendar-x"] == nil { map["calendar-x"] = .calendarX }
        if map["calendarx"] == nil { map["calendarx"] = .calendarX }
        if map["clock"] == nil { map["clock"] = .clock }
        if map["clock"] == nil { map["clock"] = .clock }
        if map["schedule"] == nil { map["schedule"] = .clock }
        if map["timer"] == nil { map["timer"] = .timer }
        if map["timer"] == nil { map["timer"] = .timer }
        if map["history"] == nil { map["history"] = .history }
        if map["clock-counter-clockwise"] == nil { map["clock-counter-clockwise"] = .history }
        if map["history"] == nil { map["history"] = .history }
        if map["historytoggleoff"] == nil { map["historytoggleoff"] = .history }
        if map["user"] == nil { map["user"] = .user }
        if map["user"] == nil { map["user"] = .user }
        if map["person"] == nil { map["person"] = .user }
        if map["user-circle"] == nil { map["user-circle"] = .userCircle }
        if map["accountcircle"] == nil { map["accountcircle"] = .userCircle }
        if map["circleuser"] == nil { map["circleuser"] = .userCircle }
        if map["users"] == nil { map["users"] = .users }
        if map["users"] == nil { map["users"] = .users }
        if map["group"] == nil { map["group"] = .users }
        if map["chat"] == nil { map["chat"] = .chat }
        if map["chat-circle"] == nil { map["chat-circle"] = .chat }
        if map["chatcircle"] == nil { map["chatcircle"] = .chat }
        if map["messagecircle"] == nil { map["messagecircle"] = .chat }
        if map["chatbubble"] == nil { map["chatbubble"] = .chat }
        if map["chatbubbleoutline"] == nil { map["chatbubbleoutline"] = .chat }
        if map["chat-square"] == nil { map["chat-square"] = .chatSquare }
        if map["chat"] == nil { map["chat"] = .chatSquare }
        if map["messagesquare"] == nil { map["messagesquare"] = .chatSquare }
        if map["chat-dashed"] == nil { map["chat-dashed"] = .chatDashed }
        if map["chat-circle-dots"] == nil { map["chat-circle-dots"] = .chatDashed }
        if map["messagecircledashed"] == nil { map["messagecircledashed"] = .chatDashed }
        if map["chats"] == nil { map["chats"] = .chats }
        if map["messagessquare"] == nil { map["messagessquare"] = .chats }
        if map["forum"] == nil { map["forum"] = .chats }
        if map["chat-text"] == nil { map["chat-text"] = .chatText }
        if map["feedback"] == nil { map["feedback"] = .chatText }
        if map["messagesquaretext"] == nil { map["messagesquaretext"] = .chatText }
        if map["file"] == nil { map["file"] = .file }
        if map["file"] == nil { map["file"] = .file }
        if map["file-text"] == nil { map["file-text"] = .fileText }
        if map["filetext"] == nil { map["filetext"] = .fileText }
        if map["description"] == nil { map["description"] = .fileText }
        if map["folder"] == nil { map["folder"] = .folder }
        if map["folder"] == nil { map["folder"] = .folder }
        if map["image"] == nil { map["image"] = .image }
        if map["image"] == nil { map["image"] = .image }
        if map["images"] == nil { map["images"] = .images }
        if map["photolibrary"] == nil { map["photolibrary"] = .images }
        if map["images"] == nil { map["images"] = .images }
        if map["camera"] == nil { map["camera"] = .camera }
        if map["photocamera"] == nil { map["photocamera"] = .camera }
        if map["camera"] == nil { map["camera"] = .camera }
        if map["video"] == nil { map["video"] = .video }
        if map["video-camera"] == nil { map["video-camera"] = .video }
        if map["video"] == nil { map["video"] = .video }
        if map["videocam"] == nil { map["videocam"] = .video }
        if map["film"] == nil { map["film"] = .film }
        if map["film-strip"] == nil { map["film-strip"] = .film }
        if map["film"] == nil { map["film"] = .film }
        if map["movie"] == nil { map["movie"] = .film }
        if map["film-slate"] == nil { map["film-slate"] = .filmSlate }
        if map["clapperboard"] == nil { map["clapperboard"] = .filmSlate }
        if map["monitor-play"] == nil { map["monitor-play"] = .monitorPlay }
        if map["ondemandvideo"] == nil { map["ondemandvideo"] = .monitorPlay }
        if map["smartdisplay"] == nil { map["smartdisplay"] = .monitorPlay }
        if map["slideshow"] == nil { map["slideshow"] = .monitorPlay }
        if map["videolibrary"] == nil { map["videolibrary"] = .monitorPlay }
        if map["tv"] == nil { map["tv"] = .tv }
        if map["television-simple"] == nil { map["television-simple"] = .tv }
        if map["tv"] == nil { map["tv"] = .tv }
        if map["monitor"] == nil { map["monitor"] = .monitor }
        if map["monitor"] == nil { map["monitor"] = .monitor }
        if map["desktop"] == nil { map["desktop"] = .desktop }
        if map["desktop"] == nil { map["desktop"] = .desktop }
        if map["phone"] == nil { map["phone"] = .phone }
        if map["call"] == nil { map["call"] = .phone }
        if map["phone"] == nil { map["phone"] = .phone }
        if map["phone-off"] == nil { map["phone-off"] = .phoneOff }
        if map["phone-disconnect"] == nil { map["phone-disconnect"] = .phoneOff }
        if map["callend"] == nil { map["callend"] = .phoneOff }
        if map["phoneoff"] == nil { map["phoneoff"] = .phoneOff }
        if map["microphone"] == nil { map["microphone"] = .microphone }
        if map["mic"] == nil { map["mic"] = .microphone }
        if map["microphone"] == nil { map["microphone"] = .microphone }
        if map["microphone-off"] == nil { map["microphone-off"] = .microphoneOff }
        if map["microphone-slash"] == nil { map["microphone-slash"] = .microphoneOff }
        if map["micoff"] == nil { map["micoff"] = .microphoneOff }
        if map["volume"] == nil { map["volume"] = .volume }
        if map["speaker-high"] == nil { map["speaker-high"] = .volume }
        if map["volumeup"] == nil { map["volumeup"] = .volume }
        if map["volume2"] == nil { map["volume2"] = .volume }
        if map["volume-off"] == nil { map["volume-off"] = .volumeOff }
        if map["speaker-slash"] == nil { map["speaker-slash"] = .volumeOff }
        if map["volumeoff"] == nil { map["volumeoff"] = .volumeOff }
        if map["volumex"] == nil { map["volumex"] = .volumeOff }
        if map["waveform"] == nil { map["waveform"] = .waveform }
        if map["graphiceq"] == nil { map["graphiceq"] = .waveform }
        if map["audiolines"] == nil { map["audiolines"] = .waveform }
        if map["broadcast"] == nil { map["broadcast"] = .broadcast }
        if map["radio"] == nil { map["radio"] = .broadcast }
        if map["podcasts"] == nil { map["podcasts"] = .broadcast }
        if map["rss"] == nil { map["rss"] = .rss }
        if map["rssfeed"] == nil { map["rssfeed"] = .rss }
        if map["rss"] == nil { map["rss"] = .rss }
        if map["megaphone"] == nil { map["megaphone"] = .megaphone }
        if map["campaign"] == nil { map["campaign"] = .megaphone }
        if map["megaphone"] == nil { map["megaphone"] = .megaphone }
        if map["inbox"] == nil { map["inbox"] = .inbox }
        if map["tray"] == nil { map["tray"] = .inbox }
        if map["inbox"] == nil { map["inbox"] = .inbox }
        if map["mail"] == nil { map["mail"] = .mail }
        if map["envelope"] == nil { map["envelope"] = .mail }
        if map["mail"] == nil { map["mail"] = .mail }
        if map["email"] == nil { map["email"] = .mail }
        if map["mail-open"] == nil { map["mail-open"] = .mailOpen }
        if map["envelope-open"] == nil { map["envelope-open"] = .mailOpen }
        if map["drafts"] == nil { map["drafts"] = .mailOpen }
        if map["mailopen"] == nil { map["mailopen"] = .mailOpen }
        if map["book-open"] == nil { map["book-open"] = .bookOpen }
        if map["bookopen"] == nil { map["bookopen"] = .bookOpen }
        if map["menubook"] == nil { map["menubook"] = .bookOpen }
        if map["lightbulb"] == nil { map["lightbulb"] = .lightbulb }
        if map["lightbulb"] == nil { map["lightbulb"] = .lightbulb }
        if map["lightning"] == nil { map["lightning"] = .lightning }
        if map["zap"] == nil { map["zap"] = .lightning }
        if map["bolt"] == nil { map["bolt"] = .lightning }
        if map["lightning"] == nil { map["lightning"] = .lightning }
        if map["flame"] == nil { map["flame"] = .flame }
        if map["flame"] == nil { map["flame"] = .flame }
        if map["localfiredepartment"] == nil { map["localfiredepartment"] = .flame }
        if map["snowflake"] == nil { map["snowflake"] = .snowflake }
        if map["snowflake"] == nil { map["snowflake"] = .snowflake }
        if map["wind"] == nil { map["wind"] = .wind }
        if map["wind"] == nil { map["wind"] = .wind }
        if map["drop"] == nil { map["drop"] = .drop }
        if map["drop"] == nil { map["drop"] = .drop }
        if map["droplet"] == nil { map["droplet"] = .drop }
        if map["waterdrop"] == nil { map["waterdrop"] = .drop }
        if map["thermometer"] == nil { map["thermometer"] = .thermometer }
        if map["thermometer"] == nil { map["thermometer"] = .thermometer }
        if map["sun"] == nil { map["sun"] = .sun }
        if map["sun"] == nil { map["sun"] = .sun }
        if map["lightmode"] == nil { map["lightmode"] = .sun }
        if map["moon"] == nil { map["moon"] = .moon }
        if map["moon"] == nil { map["moon"] = .moon }
        if map["darkmode"] == nil { map["darkmode"] = .moon }
        if map["sparkle"] == nil { map["sparkle"] = .sparkle }
        if map["sparkles"] == nil { map["sparkles"] = .sparkle }
        if map["autoawesome"] == nil { map["autoawesome"] = .sparkle }
        if map["robot"] == nil { map["robot"] = .robot }
        if map["bot"] == nil { map["bot"] = .robot }
        if map["smarttoy"] == nil { map["smarttoy"] = .robot }
        if map["cpu"] == nil { map["cpu"] = .cpu }
        if map["cpu"] == nil { map["cpu"] = .cpu }
        if map["memory"] == nil { map["memory"] = .cpu }
        if map["database"] == nil { map["database"] = .database }
        if map["database"] == nil { map["database"] = .database }
        if map["storage"] == nil { map["storage"] = .database }
        if map["hard-drive"] == nil { map["hard-drive"] = .hardDrive }
        if map["harddrive"] == nil { map["harddrive"] = .hardDrive }
        if map["hard-drives"] == nil { map["hard-drives"] = .hardDrives }
        if map["dns"] == nil { map["dns"] = .hardDrives }
        if map["server"] == nil { map["server"] = .hardDrives }
        if map["router"] == nil { map["router"] = .router }
        if map["network"] == nil { map["network"] = .router }
        if map["router"] == nil { map["router"] = .router }
        if map["plug"] == nil { map["plug"] = .plug }
        if map["plug"] == nil { map["plug"] = .plug }
        if map["cable"] == nil { map["cable"] = .plug }
        if map["battery"] == nil { map["battery"] = .battery }
        if map["battery-full"] == nil { map["battery-full"] = .battery }
        if map["battery"] == nil { map["battery"] = .battery }
        if map["batteryfull"] == nil { map["batteryfull"] = .battery }
        if map["wifi"] == nil { map["wifi"] = .wifi }
        if map["wifi-high"] == nil { map["wifi-high"] = .wifi }
        if map["wifi"] == nil { map["wifi"] = .wifi }
        if map["wifi-off"] == nil { map["wifi-off"] = .wifiOff }
        if map["wifi-slash"] == nil { map["wifi-slash"] = .wifiOff }
        if map["wifioff"] == nil { map["wifioff"] = .wifiOff }
        if map["wifislash"] == nil { map["wifislash"] = .wifiOff }
        if map["cloud-download"] == nil { map["cloud-download"] = .cloudDownload }
        if map["cloud-arrow-down"] == nil { map["cloud-arrow-down"] = .cloudDownload }
        if map["clouddownload"] == nil { map["clouddownload"] = .cloudDownload }
        if map["cloud-off"] == nil { map["cloud-off"] = .cloudOff }
        if map["cloud-slash"] == nil { map["cloud-slash"] = .cloudOff }
        if map["cloudoff"] == nil { map["cloudoff"] = .cloudOff }
        if map["globe"] == nil { map["globe"] = .globe }
        if map["public"] == nil { map["public"] = .globe }
        if map["globe"] == nil { map["globe"] = .globe }
        if map["language"] == nil { map["language"] = .globe }
        if map["compass"] == nil { map["compass"] = .compass }
        if map["compass"] == nil { map["compass"] = .compass }
        if map["explore"] == nil { map["explore"] = .compass }
        if map["crosshair"] == nil { map["crosshair"] = .crosshair }
        if map["crosshair"] == nil { map["crosshair"] = .crosshair }
        if map["mylocation"] == nil { map["mylocation"] = .crosshair }
        if map["map-pin"] == nil { map["map-pin"] = .mapPin }
        if map["place"] == nil { map["place"] = .mapPin }
        if map["mappin"] == nil { map["mappin"] = .mapPin }
        if map["locationon"] == nil { map["locationon"] = .mapPin }
        if map["radar"] == nil { map["radar"] = .radar }
        if map["target"] == nil { map["target"] = .radar }
        if map["radar"] == nil { map["radar"] = .radar }
        if map["activity"] == nil { map["activity"] = .activity }
        if map["pulse"] == nil { map["pulse"] = .activity }
        if map["activity"] == nil { map["activity"] = .activity }
        if map["heartbeat"] == nil { map["heartbeat"] = .heartbeat }
        if map["monitorheart"] == nil { map["monitorheart"] = .heartbeat }
        if map["heartpulse"] == nil { map["heartpulse"] = .heartbeat }
        if map["chart-pie"] == nil { map["chart-pie"] = .chartPie }
        if map["chart-pie-slice"] == nil { map["chart-pie-slice"] = .chartPie }
        if map["datausage"] == nil { map["datausage"] = .chartPie }
        if map["piechart"] == nil { map["piechart"] = .chartPie }
        if map["chart-bar"] == nil { map["chart-bar"] = .chartBar }
        if map["barchart"] == nil { map["barchart"] = .chartBar }
        if map["chartcolumn"] == nil { map["chartcolumn"] = .chartBar }
        if map["chart-line"] == nil { map["chart-line"] = .chartLine }
        if map["linechart"] == nil { map["linechart"] = .chartLine }
        if map["showchart"] == nil { map["showchart"] = .chartLine }
        if map["trendingup"] == nil { map["trendingup"] = .chartLine }
        if map["grid"] == nil { map["grid"] = .grid }
        if map["squares-four"] == nil { map["squares-four"] = .grid }
        if map["layoutgrid"] == nil { map["layoutgrid"] = .grid }
        if map["grid2x2"] == nil { map["grid2x2"] = .grid }
        if map["dashboard"] == nil { map["dashboard"] = .grid }
        if map["apps"] == nil { map["apps"] = .grid }
        if map["widgets"] == nil { map["widgets"] = .grid }
        if map["squaresfour"] == nil { map["squaresfour"] = .grid }
        if map["grid-nine"] == nil { map["grid-nine"] = .gridNine }
        if map["grid3x3"] == nil { map["grid3x3"] = .gridNine }
        if map["list-checks"] == nil { map["list-checks"] = .listChecks }
        if map["listchecks"] == nil { map["listchecks"] = .listChecks }
        if map["listtodo"] == nil { map["listtodo"] = .listChecks }
        if map["checklist"] == nil { map["checklist"] = .listChecks }
        if map["list-bullets"] == nil { map["list-bullets"] = .listBullets }
        if map["viewlist"] == nil { map["viewlist"] = .listBullets }
        if map["listalt"] == nil { map["listalt"] = .listBullets }
        if map["rows"] == nil { map["rows"] = .rows }
        if map["viewagenda"] == nil { map["viewagenda"] = .rows }
        if map["rows"] == nil { map["rows"] = .rows }
        if map["crown"] == nil { map["crown"] = .crown }
        if map["crown"] == nil { map["crown"] = .crown }
        if map["workspacepremium"] == nil { map["workspacepremium"] = .crown }
        if map["flask"] == nil { map["flask"] = .flask }
        if map["flaskconical"] == nil { map["flaskconical"] = .flask }
        if map["science"] == nil { map["science"] = .flask }
        if map["gavel"] == nil { map["gavel"] = .gavel }
        if map["gavel"] == nil { map["gavel"] = .gavel }
        if map["vote"] == nil { map["vote"] = .vote }
        if map["check-square"] == nil { map["check-square"] = .vote }
        if map["vote"] == nil { map["vote"] = .vote }
        if map["howtovote"] == nil { map["howtovote"] = .vote }
        if map["tag"] == nil { map["tag"] = .tag }
        if map["sell"] == nil { map["sell"] = .tag }
        if map["tag"] == nil { map["tag"] = .tag }
        if map["briefcase"] == nil { map["briefcase"] = .briefcase }
        if map["work"] == nil { map["work"] = .briefcase }
        if map["briefcase"] == nil { map["briefcase"] = .briefcase }
        if map["wallet"] == nil { map["wallet"] = .wallet }
        if map["accountbalancewallet"] == nil { map["accountbalancewallet"] = .wallet }
        if map["wallet"] == nil { map["wallet"] = .wallet }
        if map["package"] == nil { map["package"] = .package }
        if map["inventory"] == nil { map["inventory"] = .package }
        if map["package"] == nil { map["package"] = .package }
        if map["puzzle"] == nil { map["puzzle"] = .puzzle }
        if map["puzzle-piece"] == nil { map["puzzle-piece"] = .puzzle }
        if map["extension"] == nil { map["extension"] = .puzzle }
        if map["puzzle"] == nil { map["puzzle"] = .puzzle }
        if map["wrench"] == nil { map["wrench"] = .wrench }
        if map["build"] == nil { map["build"] = .wrench }
        if map["wrench"] == nil { map["wrench"] = .wrench }
        if map["hand"] == nil { map["hand"] = .hand }
        if map["pantool"] == nil { map["pantool"] = .hand }
        if map["hand"] == nil { map["hand"] = .hand }
        if map["hand-tap"] == nil { map["hand-tap"] = .handTap }
        if map["touchapp"] == nil { map["touchapp"] = .handTap }
        if map["pointer"] == nil { map["pointer"] = .handTap }
        if map["keyboard"] == nil { map["keyboard"] = .keyboard }
        if map["keyboard"] == nil { map["keyboard"] = .keyboard }
        if map["translate"] == nil { map["translate"] = .translate }
        if map["translate"] == nil { map["translate"] = .translate }
        if map["languages"] == nil { map["languages"] = .translate }
        if map["confetti"] == nil { map["confetti"] = .confetti }
        if map["celebration"] == nil { map["celebration"] = .confetti }
        if map["partypopper"] == nil { map["partypopper"] = .confetti }
        if map["fork-knife"] == nil { map["fork-knife"] = .forkKnife }
        if map["restaurant"] == nil { map["restaurant"] = .forkKnife }
        if map["utensilscrossed"] == nil { map["utensilscrossed"] = .forkKnife }
        if map["picture-in-picture"] == nil { map["picture-in-picture"] = .pictureInPicture }
        if map["pictureinpicturealt"] == nil { map["pictureinpicturealt"] = .pictureInPicture }
        if map["system-update"] == nil { map["system-update"] = .systemUpdate }
        if map["arrow-circle-down"] == nil { map["arrow-circle-down"] = .systemUpdate }
        if map["systemupdate"] == nil { map["systemupdate"] = .systemUpdate }
        if map["car"] == nil { map["car"] = .car }
        if map["directionscar"] == nil { map["directionscar"] = .car }
        if map["car"] == nil { map["car"] = .car }
        if map["taxi"] == nil { map["taxi"] = .taxi }
        if map["localtaxi"] == nil { map["localtaxi"] = .taxi }
        if map["bus"] == nil { map["bus"] = .bus }
        if map["directionsbus"] == nil { map["directionsbus"] = .bus }
        if map["bus"] == nil { map["bus"] = .bus }
        if map["train"] == nil { map["train"] = .train }
        if map["directionstransit"] == nil { map["directionstransit"] = .train }
        if map["train"] == nil { map["train"] = .train }
        if map["subway"] == nil { map["subway"] = .subway }
        if map["subway"] == nil { map["subway"] = .subway }
        if map["trainfront"] == nil { map["trainfront"] = .subway }
        if map["tram"] == nil { map["tram"] = .tram }
        if map["tram"] == nil { map["tram"] = .tram }
        if map["airplane"] == nil { map["airplane"] = .airplane }
        if map["flight"] == nil { map["flight"] = .airplane }
        if map["plane"] == nil { map["plane"] = .airplane }
        if map["airplanetilt"] == nil { map["airplanetilt"] = .airplane }
        if map["bicycle"] == nil { map["bicycle"] = .bicycle }
        if map["directionsbike"] == nil { map["directionsbike"] = .bicycle }
        if map["bike"] == nil { map["bike"] = .bicycle }
        if map["motorcycle"] == nil { map["motorcycle"] = .motorcycle }
        if map["twowheeler"] == nil { map["twowheeler"] = .motorcycle }
        if map["boat"] == nil { map["boat"] = .boat }
        if map["directionsboat"] == nil { map["directionsboat"] = .boat }
        if map["ship"] == nil { map["ship"] = .boat }
        if map["walk"] == nil { map["walk"] = .walk }
        if map["person-simple-walk"] == nil { map["person-simple-walk"] = .walk }
        if map["directionswalk"] == nil { map["directionswalk"] = .walk }
        if map["footprints"] == nil { map["footprints"] = .walk }
        if map["run"] == nil { map["run"] = .run }
        if map["person-simple-run"] == nil { map["person-simple-run"] = .run }
        if map["directionsrun"] == nil { map["directionsrun"] = .run }
        if map["ski"] == nil { map["ski"] = .ski }
        if map["person-simple-ski"] == nil { map["person-simple-ski"] = .ski }
        if map["downhillskiing"] == nil { map["downhillskiing"] = .ski }
        if map["share-ios"] == nil { map["share-ios"] = .shareIos }
        if map["export"] == nil { map["export"] = .shareIos }
        if map["iosshare"] == nil { map["iosshare"] = .shareIos }
        if map["shareios"] == nil { map["shareios"] = .shareIos }
        if map["sort"] == nil { map["sort"] = .sort }
        if map["arrows-down-up"] == nil { map["arrows-down-up"] = .sort }
        if map["arrowupdown"] == nil { map["arrowupdown"] = .sort }
        if map["swapvert"] == nil { map["swapvert"] = .sort }
        if map["calendar-dots"] == nil { map["calendar-dots"] = .calendarDots }
        if map["calendardays"] == nil { map["calendardays"] = .calendarDots }
        if map["note"] == nil { map["note"] = .note }
        if map["stickynote"] == nil { map["stickynote"] = .note }
        if map["note"] == nil { map["note"] = .note }
        if map["code"] == nil { map["code"] = .code }
        if map["code"] == nil { map["code"] = .code }
        if map["terminal"] == nil { map["terminal"] = .terminal }
        if map["terminal-window"] == nil { map["terminal-window"] = .terminal }
        if map["terminal"] == nil { map["terminal"] = .terminal }
        if map["squareterminal"] == nil { map["squareterminal"] = .terminal }
        if map["image-broken"] == nil { map["image-broken"] = .imageBroken }
        if map["imagebroken"] == nil { map["imagebroken"] = .imageBroken }
        if map["imageoff"] == nil { map["imageoff"] = .imageBroken }
        if map["brokenimage"] == nil { map["brokenimage"] = .imageBroken }
        return map
    }()
}
