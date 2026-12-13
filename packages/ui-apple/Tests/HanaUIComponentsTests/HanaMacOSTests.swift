import XCTest
import SwiftUI
import HanaUI

@MainActor
final class HanaMacOSTests: XCTestCase {
    private struct SampleRow: Identifiable, Sendable {
        let id: String
        let name: String
        let role: String
    }

    func testCommandPaletteGroupedOrderingMatchesFlattenedNavigation() {
        let items: [HCommandItem] = [
            HCommandItem(id: "A1", title: "Alpha One", group: "G1") {},
            HCommandItem(id: "B1", title: "Beta One", group: "G2") {},
            HCommandItem(id: "A2", title: "Alpha Two", group: "G1") {},
        ]

        let grouped = HCommandPalette.orderedDisplayedItems(items: items, query: "")
        XCTAssertEqual(grouped.map(\.group), ["G1", "G2"])
        XCTAssertEqual(grouped[0].items.map(\.id), ["A1", "A2"])
        XCTAssertEqual(grouped[1].items.map(\.id), ["B1"])

        let flattened = HCommandPalette.flattenedDisplayedItems(items: items, query: "")
        XCTAssertEqual(flattened.map(\.id), ["A1", "A2", "B1"])

        let filtered = HCommandPalette.flattenedDisplayedItems(items: items, query: "Alpha")
        XCTAssertEqual(filtered.map(\.id), ["A1", "A2"])
    }

    func testCommandPaletteSkipsDisabledItems() {
        let items: [HCommandItem] = [
            HCommandItem(id: "d0", title: "Disabled First", disabled: true) {},
            HCommandItem(id: "e1", title: "Enabled One") {},
            HCommandItem(id: "d2", title: "Disabled Middle", disabled: true) {},
            HCommandItem(id: "e3", title: "Enabled Two") {},
            HCommandItem(id: "d4", title: "Disabled Last", disabled: true) {},
        ]

        XCTAssertEqual(HCommandPalette.firstSelectableIndex(in: items), 1)
        XCTAssertEqual(HCommandPalette.nextSelectableIndex(in: items, from: 1, delta: 1), 3)
        XCTAssertEqual(HCommandPalette.nextSelectableIndex(in: items, from: 3, delta: 1), 1)
        XCTAssertEqual(HCommandPalette.nextSelectableIndex(in: items, from: 3, delta: -1), 1)
        XCTAssertEqual(HCommandPalette.nextSelectableIndex(in: items, from: 1, delta: -1), 3)

        let allDisabled: [HCommandItem] = [
            HCommandItem(id: "x1", title: "Disabled A", disabled: true) {},
            HCommandItem(id: "x2", title: "Disabled B", disabled: true) {},
        ]
        XCTAssertNil(HCommandPalette.firstSelectableIndex(in: allDisabled))
        XCTAssertNil(HCommandPalette.nextSelectableIndex(in: allDisabled, from: 0, delta: 1))
        XCTAssertNil(HCommandPalette.firstSelectableIndex(in: []))
        XCTAssertNil(HCommandPalette.nextSelectableIndex(in: [], from: 0, delta: 1))
    }

    func testMenuShortcutDisplayAndHashable() {
        let cmdN = HMenuShortcut("n")
        XCTAssertEqual(cmdN.display, "⌘N")

        let cmdShiftP = HMenuShortcut("p", modifiers: [.command, .shift])
        XCTAssertEqual(cmdShiftP.display, "⇧⌘P")

        let ctrlOptD = HMenuShortcut(key: "d", modifiers: [.control, .option])
        XCTAssertEqual(ctrlOptD.display, "⌃⌥D")

        let allMods = HMenuShortcut("k", modifiers: [.command, .shift, .option, .control])
        XCTAssertEqual(allMods.display, "⌃⌥⇧⌘K")

        let set: Set<HMenuShortcut> = [cmdN, HMenuShortcut("n", modifiers: .command), cmdShiftP]
        XCTAssertEqual(set.count, 2)
    }

    func testCommandRegistryAndMenuConversion() {
        let commands: [HMenuCommand] = [
            HMenuCommand(
                id: "new-doc",
                title: "New Document",
                subtitle: "Create a blank file",
                group: "File",
                icon: .add,
                keywords: ["create"],
                shortcut: HMenuShortcut("n")
            ) {},
            HMenuCommand(
                id: "toggle-inspector",
                title: "Toggle Inspector",
                group: "View",
                shortcut: HMenuShortcut("i", modifiers: [.command, .option])
            ) {},
            HMenuCommand(
                id: "save-doc",
                title: "Save",
                group: "File",
                shortcut: HMenuShortcut("s"),
                disabled: true
            ) {},
        ]

        let registry = HCommandRegistry(commands: commands)
        XCTAssertEqual(registry.groupedCommands.map(\.group), ["File", "View"])
        XCTAssertEqual(registry.groupedCommands[0].commands.map(\.id), ["new-doc", "save-doc"])

        let items = registry.toCommandItems()
        XCTAssertEqual(items.count, 3)
        XCTAssertEqual(items[0].shortcut, "⌘N")
        XCTAssertEqual(items[1].shortcut, "⌥⌘I")
        XCTAssertTrue(items[2].disabled)

        let palette = HCommandPalette(isOpen: .constant(true), registry: registry)
        XCTAssertNotNil(palette)

        let menuCommands = HanaMenuCommands(title: "Hana")
        XCTAssertNotNil(menuCommands)

        let boundView = Text("Workspace").hanaCommandRegistry(registry)
        XCTAssertNotNil(boundView)
    }

    func testWindowToolbarInspectorAndNativeTableInstantiate() {
        let fullToolbar = Text("Content")
            .hanaWindowToolbar(title: "Workspace", subtitle: "24 items") {
                Text("Leading")
            } principal: {
                Text("Principal")
            } trailing: {
                Text("Trailing")
            }
        XCTAssertNotNil(fullToolbar)

        let minimalToolbar = Text("Content")
            .hanaWindowToolbar(title: "Minimal")
        XCTAssertNotNil(minimalToolbar)

        let inspectorView = Text("Canvas")
            .hanaInspector(isPresented: .constant(true), title: "Properties", minWidth: 240, idealWidth: 300, maxWidth: 420) {
                Text("Inspector body")
            }
        XCTAssertNotNil(inspectorView)

        let rows = [
            SampleRow(id: "1", name: "Ada", role: "Engineer"),
            SampleRow(id: "2", name: "Grace", role: "Architect"),
        ]
        let table = HNativeTable(
            rows,
            selection: .constant(Set(["1"])),
            sortOrder: .constant([KeyPathComparator(\SampleRow.name)])
        ) {
            TableColumn("Name", value: \.name)
            TableColumn("Role", value: \.role)
        }
        XCTAssertNotNil(table)
    }
}
