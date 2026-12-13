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

public enum HTableSelectionScope: String, Sendable {
    case visible
    case all
}

/// Pure selection math for `HTable` header select-all toggles.
public enum HTableSelectionMath {
    public static func toggleSelectAll<ID: Hashable>(
        selected: Set<ID>,
        visibleIds: [ID],
        scope: HTableSelectionScope = .visible
    ) -> Set<ID> {
        guard !visibleIds.isEmpty else { return selected }
        let visibleSet = Set(visibleIds)
        let allVisibleSelected = visibleSet.isSubset(of: selected)

        switch scope {
        case .visible:
            return allVisibleSelected
                ? selected.subtracting(visibleSet)
                : selected.union(visibleSet)
        case .all:
            return allVisibleSelected
                ? []
                : selected.union(visibleSet)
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

/// Multiplatform structured data table with virtualized rows, sortable columns, density, compact adaptation, and scoped row selection.
public struct HTable<Row: Identifiable & Sendable>: View where Row.ID: Hashable & Sendable {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.hanaStrings) private var strings
    #if os(iOS)
    @Environment(\.horizontalSizeClass) private var horizontalSizeClass
    #endif

    private let rows: [Row]
    private let columns: [HTableColumn<Row>]
    private let density: HDensity
    private let sortState: Binding<HTableSortState?>?
    private let selectedIds: Binding<Set<Row.ID>>?
    private let selectionScope: HTableSelectionScope
    private let adaptToCompact: Bool
    private let onRowTap: ((Row) -> Void)?
    private let emptyTitle: String?

    @State private var hoveredRowId: Row.ID?

    public init(
        rows: [Row],
        columns: [HTableColumn<Row>],
        density: HDensity = .md,
        sort: Binding<HTableSortState?>? = nil,
        selection: Binding<Set<Row.ID>>? = nil,
        selectionScope: HTableSelectionScope = .visible,
        adaptToCompact: Bool = true,
        emptyTitle: String? = nil,
        onRowTap: ((Row) -> Void)? = nil
    ) {
        self.rows = rows
        self.columns = columns
        self.density = density
        self.sortState = sort
        self.selectedIds = selection
        self.selectionScope = selectionScope
        self.adaptToCompact = adaptToCompact
        self.emptyTitle = emptyTitle
        self.onRowTap = onRowTap
    }

    private var verticalPadding: CGFloat {
        density == .sm ? theme.space.s3 : theme.space.s4
    }

    private var useCompactCards: Bool {
        #if os(iOS)
        return adaptToCompact && horizontalSizeClass == .compact && columns.count > 2
        #else
        return false
        #endif
    }

    public var body: some View {
        let shape = RoundedRectangle(cornerRadius: theme.radius.md, style: .continuous)
        VStack(spacing: 0) {
            if useCompactCards {
                if let selectedIds {
                    compactSelectHeader(selectedIds: selectedIds)
                    HDivider()
                }
                if let sortState, columns.contains(where: \.sortable) {
                    compactSortBar(sortState: sortState)
                    HDivider()
                }
            } else {
                headerRow
                HDivider()
            }

            if rows.isEmpty {
                HEmptyState(title: emptyTitle ?? strings.noData)
            } else {
                LazyVStack(spacing: 0) {
                    ForEach(rows) { row in
                        if useCompactCards {
                            compactCardRow(row)
                        } else {
                            dataRow(row)
                        }
                        if row.id != rows.last?.id {
                            HDivider()
                        }
                    }
                }
            }
        }
        .background(theme.color.surface, in: shape)
        .overlay(shape.stroke(theme.color.border, lineWidth: theme.border.thin))
        .clipShape(shape)
    }

    private func compactSelectHeader(selectedIds: Binding<Set<Row.ID>>) -> some View {
        let allSelected = !rows.isEmpty && rows.allSatisfy { selectedIds.wrappedValue.contains($0.id) }
        let someSelected = !allSelected && rows.contains { selectedIds.wrappedValue.contains($0.id) }
        return HStack(spacing: theme.space.s3) {
            HCheckbox(
                isChecked: Binding(
                    get: { allSelected },
                    set: { _ in
                        selectedIds.wrappedValue = HTableSelectionMath.toggleSelectAll(
                            selected: selectedIds.wrappedValue,
                            visibleIds: rows.map(\.id),
                            scope: selectionScope
                        )
                    }
                ),
                indeterminate: someSelected
            )
            .frame(width: 24)
            Text(strings.selectAll)
                .hanaText(theme.typography.caption)
                .fontWeight(.semibold)
                .foregroundStyle(theme.color.textSecondary)
            Spacer()
        }
        .padding(.horizontal, theme.space.s5)
        .padding(.vertical, verticalPadding)
        .background(theme.color.surfaceSecondary)
    }

    private func compactSortBar(sortState: Binding<HTableSortState?>) -> some View {
        let sortableColumns = columns.filter(\.sortable)
        return ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: theme.space.s2) {
                ForEach(sortableColumns) { column in
                    let isActive = sortState.wrappedValue?.columnId == column.id
                    let pillShape = Capsule(style: .continuous)
                    Button {
                        toggleSort(columnId: column.id, sortState: sortState)
                    } label: {
                        HStack(spacing: theme.space.s1) {
                            Text(column.title)
                                .hanaText(theme.typography.caption)
                                .fontWeight(isActive ? .semibold : .medium)
                                .foregroundStyle(isActive ? theme.color.accentText : theme.color.textSecondary)
                            sortIcon(for: column.id, state: sortState.wrappedValue)
                        }
                        .padding(.horizontal, theme.space.s3)
                        .padding(.vertical, theme.space.s2)
                        .background(
                            isActive ? theme.color.accentSubtle : theme.color.surface,
                            in: pillShape
                        )
                        .overlay(
                            pillShape.stroke(
                                isActive ? theme.color.accent.opacity(0.4) : theme.color.border,
                                lineWidth: theme.border.thin
                            )
                        )
                    }
                    .buttonStyle(.plain)
                }
            }
            .padding(.horizontal, theme.space.s5)
            .padding(.vertical, theme.space.s3)
        }
        .background(theme.color.surfaceSecondary)
    }

    private func toggleSort(columnId: String, sortState: Binding<HTableSortState?>) {
        HanaHaptics.selection()
        if let current = sortState.wrappedValue, current.columnId == columnId {
            sortState.wrappedValue = HTableSortState(
                columnId: columnId,
                direction: current.direction == .ascending ? .descending : .ascending
            )
        } else {
            sortState.wrappedValue = HTableSortState(columnId: columnId, direction: .ascending)
        }
    }

    private var headerRow: some View {
        HStack(spacing: theme.space.s4) {
            if let selectedIds {
                let allSelected = !rows.isEmpty && rows.allSatisfy { selectedIds.wrappedValue.contains($0.id) }
                let someSelected = !allSelected && rows.contains { selectedIds.wrappedValue.contains($0.id) }
                HCheckbox(
                    isChecked: Binding(
                        get: { allSelected },
                        set: { _ in
                            selectedIds.wrappedValue = HTableSelectionMath.toggleSelectAll(
                                selected: selectedIds.wrappedValue,
                                visibleIds: rows.map(\.id),
                                scope: selectionScope
                            )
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
                            toggleSort(columnId: column.id, sortState: sortState)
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

        let base = HStack(spacing: theme.space.s4) {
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
        .onTapGesture {
            onRowTap?(row)
        }

        #if os(macOS)
        return base.onHover { hovering in
            hoveredRowId = hovering ? row.id : (hoveredRowId == row.id ? nil : hoveredRowId)
        }
        #else
        return base
        #endif
    }

    private func compactCardRow(_ row: Row) -> some View {
        let isSelected = selectedIds?.wrappedValue.contains(row.id) ?? false

        return VStack(alignment: .leading, spacing: theme.space.s2) {
            if let selectedIds {
                HStack {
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
                    Spacer()
                }
            }

            ForEach(columns) { column in
                HStack(alignment: .firstTextBaseline, spacing: theme.space.s3) {
                    Text(column.title)
                        .hanaText(theme.typography.caption)
                        .fontWeight(.semibold)
                        .foregroundStyle(theme.color.textSecondary)
                    Spacer(minLength: theme.space.s2)
                    column.cell(row)
                        .multilineTextAlignment(.trailing)
                }
            }
        }
        .padding(.horizontal, theme.space.s5)
        .padding(.vertical, verticalPadding)
        .background(isSelected ? theme.color.accentSubtle.opacity(0.6) : .clear)
        .contentShape(Rectangle())
        .onTapGesture {
            onRowTap?(row)
        }
    }
}
