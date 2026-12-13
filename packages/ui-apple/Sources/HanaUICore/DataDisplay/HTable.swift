import SwiftUI
import HanaUITokens
import HanaUIIcons

public enum HTableSortDirection: String, CaseIterable, Sendable, Hashable {
    case ascending
    case descending
}

public struct HTableSortState: Sendable, Equatable {
    public var columnId: String
    public var direction: HTableSortDirection

    public init(columnId: String, direction: HTableSortDirection = .ascending) {
        self.columnId = columnId
        self.direction = direction
    }
}

public enum HTableAlignment: String, CaseIterable, Sendable, Hashable {
    case leading
    case center
    case trailing

    var frameAlignment: Alignment {
        switch self {
        case .leading: .leading
        case .center: .center
        case .trailing: .trailing
        }
    }
}

public struct HTableColumn<Row: Identifiable & Sendable>: Identifiable {
    public let id: String
    public let title: String
    public let alignment: HTableAlignment
    public let width: CGFloat?
    public let sortable: Bool
    public let cell: @MainActor (Row) -> AnyView

    public init<Cell: View>(
        id: String,
        title: String,
        alignment: HTableAlignment = .leading,
        width: CGFloat? = nil,
        sortable: Bool = false,
        @ViewBuilder cell: @escaping @MainActor (Row) -> Cell
    ) {
        self.id = id
        self.title = title
        self.alignment = alignment
        self.width = width
        self.sortable = sortable
        self.cell = { AnyView(cell($0)) }
    }

    public init(
        id: String,
        title: String,
        alignment: HTableAlignment = .leading,
        width: CGFloat? = nil,
        sortable: Bool = false,
        tabular: Bool = false,
        value: @escaping @MainActor (Row) -> String
    ) {
        self.init(id: id, title: title, alignment: alignment, width: width, sortable: sortable) { row in
            HText(value(row), style: .body, tabular: tabular)
        }
    }
}

/// Multiplatform structured data table with sortable columns, density, and optional row selection.
public struct HTable<Row: Identifiable & Sendable>: View where Row.ID: Hashable & Sendable {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.hanaStrings) private var strings

    private let rows: [Row]
    private let columns: [HTableColumn<Row>]
    private let density: HDensity
    private let sortState: Binding<HTableSortState?>?
    private let selectedIds: Binding<Set<Row.ID>>?
    private let onRowTap: ((Row) -> Void)?
    private let emptyTitle: String?

    @State private var hoveredRowId: Row.ID?

    public init(
        rows: [Row],
        columns: [HTableColumn<Row>],
        density: HDensity = .md,
        sort: Binding<HTableSortState?>? = nil,
        selection: Binding<Set<Row.ID>>? = nil,
        emptyTitle: String? = nil,
        onRowTap: ((Row) -> Void)? = nil
    ) {
        self.rows = rows
        self.columns = columns
        self.density = density
        self.sortState = sort
        self.selectedIds = selection
        self.emptyTitle = emptyTitle
        self.onRowTap = onRowTap
    }

    private var verticalPadding: CGFloat {
        density == .sm ? theme.space.s3 : theme.space.s4
    }

    public var body: some View {
        let shape = RoundedRectangle(cornerRadius: theme.radius.md, style: .continuous)
        VStack(spacing: 0) {
            headerRow
            HDivider()
            if rows.isEmpty {
                HEmptyState(title: emptyTitle ?? strings.noData)
            } else {
                ForEach(Array(rows.enumerated()), id: \.element.id) { index, row in
                    dataRow(row)
                    if index < rows.count - 1 {
                        HDivider()
                    }
                }
            }
        }
        .background(theme.color.surface, in: shape)
        .overlay(shape.stroke(theme.color.border, lineWidth: theme.border.thin))
        .clipShape(shape)
    }

    private var headerRow: some View {
        HStack(spacing: theme.space.s4) {
            if let selectedIds {
                let allSelected = !rows.isEmpty && rows.allSatisfy { selectedIds.wrappedValue.contains($0.id) }
                let someSelected = !allSelected && rows.contains { selectedIds.wrappedValue.contains($0.id) }
                HCheckbox(
                    isChecked: Binding(
                        get: { allSelected },
                        set: { next in
                            selectedIds.wrappedValue = next ? Set(rows.map(\.id)) : []
                        }
                    ),
                    indeterminate: someSelected
                )
                .frame(width: 24)
            }

            ForEach(columns) { column in
                Group {
                    if column.sortable, let sortState {
                        Button {
                            HanaHaptics.selection()
                            if let current = sortState.wrappedValue, current.columnId == column.id {
                                sortState.wrappedValue = HTableSortState(
                                    columnId: column.id,
                                    direction: current.direction == .ascending ? .descending : .ascending
                                )
                            } else {
                                sortState.wrappedValue = HTableSortState(columnId: column.id, direction: .ascending)
                            }
                        } label: {
                            HStack(spacing: theme.space.s2) {
                                Text(column.title)
                                    .hanaText(theme.typography.caption)
                                    .fontWeight(.semibold)
                                    .foregroundStyle(theme.color.textSecondary)
                                sortIcon(for: column.id, state: sortState.wrappedValue)
                            }
                        }
                        .buttonStyle(.plain)
                    } else {
                        Text(column.title)
                            .hanaText(theme.typography.caption)
                            .fontWeight(.semibold)
                            .foregroundStyle(theme.color.textSecondary)
                    }
                }
                .frame(width: column.width, alignment: column.alignment.frameAlignment)
                .frame(maxWidth: column.width == nil ? .infinity : nil, alignment: column.alignment.frameAlignment)
            }
        }
        .padding(.horizontal, theme.space.s5)
        .padding(.vertical, verticalPadding)
        .background(theme.color.surfaceSecondary)
    }

    @ViewBuilder
    private func sortIcon(for columnId: String, state: HTableSortState?) -> some View {
        if let state, state.columnId == columnId {
            HIcon(
                state.direction == .ascending ? .chevronUp : .chevronDown,
                size: .custom(12),
                weight: .bold,
                color: theme.color.textPrimary
            )
        } else {
            HIcon(.chevronUpDown, size: .custom(12), color: theme.color.textTertiary)
        }
    }

    private func dataRow(_ row: Row) -> some View {
        let isSelected = selectedIds?.wrappedValue.contains(row.id) ?? false
        let isHovered = hoveredRowId == row.id

        return HStack(spacing: theme.space.s4) {
            if let selectedIds {
                HCheckbox(
                    isChecked: Binding(
                        get: { selectedIds.wrappedValue.contains(row.id) },
                        set: { checked in
                            var next = selectedIds.wrappedValue
                            if checked { next.insert(row.id) } else { next.remove(row.id) }
                            selectedIds.wrappedValue = next
                        }
                    )
                )
                .frame(width: 24)
            }

            ForEach(columns) { column in
                column.cell(row)
                    .frame(width: column.width, alignment: column.alignment.frameAlignment)
                    .frame(maxWidth: column.width == nil ? .infinity : nil, alignment: column.alignment.frameAlignment)
            }
        }
        .padding(.horizontal, theme.space.s5)
        .padding(.vertical, verticalPadding)
        .background(
            isSelected ? theme.color.accentSubtle.opacity(0.6) : (isHovered ? theme.color.stateHover : .clear)
        )
        .contentShape(Rectangle())
        .onHover { hovering in
            hoveredRowId = hovering ? row.id : (hoveredRowId == row.id ? nil : hoveredRowId)
        }
        .onTapGesture {
            onRowTap?(row)
        }
    }
}
