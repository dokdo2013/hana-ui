import SwiftUI
import HanaUITokens

/// Native SwiftUI `Table` wrapper with column sorting, multi-selection, and `HanaTheme` framing.
public struct HNativeTable<
    Row: Identifiable & Sendable,
    Columns: TableColumnContent<Row, KeyPathComparator<Row>>
>: View {
    @Environment(\.hanaTheme) private var theme

    private let rows: [Row]
    @Binding private var selection: Set<Row.ID>
    @Binding private var sortOrder: [KeyPathComparator<Row>]
    private let columns: () -> Columns

    public init(
        _ rows: [Row],
        selection: Binding<Set<Row.ID>> = .constant([]),
        sortOrder: Binding<[KeyPathComparator<Row>]> = .constant([]),
        @TableColumnBuilder<Row, KeyPathComparator<Row>> columns: @escaping () -> Columns
    ) {
        self.rows = rows
        self._selection = selection
        self._sortOrder = sortOrder
        self.columns = columns
    }

    public var body: some View {
        let shape = RoundedRectangle(cornerRadius: theme.radius.md, style: .continuous)
        let table = Table(rows, selection: $selection, sortOrder: $sortOrder, columns: columns)
            .background(theme.color.surface)
            .clipShape(shape)
            .overlay(shape.stroke(theme.color.border, lineWidth: theme.border.thin))

        #if os(macOS)
        table.tableStyle(.inset(alternatesRowBackgrounds: true))
        #else
        table.tableStyle(.automatic)
        #endif
    }
}
