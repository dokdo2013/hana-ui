import SwiftUI
import HanaUITokens

/// Standard form field frame providing label, required mark, description, and error message.
public struct HField<Content: View>: View {
    @Environment(\.hanaTheme) private var theme

    private let label: String?
    private let description: String?
    private let error: String?
    private let required: Bool
    private let content: () -> Content

    public init(
        label: String? = nil,
        description: String? = nil,
        error: String? = nil,
        required: Bool = false,
        @ViewBuilder content: @escaping () -> Content
    ) {
        self.label = label
        self.description = description
        self.error = error
        self.required = required
        self.content = content
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: theme.space.s3) {
            if let label {
                HStack(spacing: theme.space.s1) {
                    Text(label)
                        .hanaText(theme.typography.label)
                        .foregroundStyle(theme.color.textPrimary)
                    if required {
                        Text("*")
                            .hanaText(theme.typography.label)
                            .foregroundStyle(theme.color.dangerText)
                    }
                }
            }

            content()

            if let error, !error.isEmpty {
                Text(error)
                    .hanaText(theme.typography.caption)
                    .foregroundStyle(theme.color.dangerText)
            } else if let description, !description.isEmpty {
                Text(description)
                    .hanaText(theme.typography.caption)
                    .foregroundStyle(theme.color.textSecondary)
            }
        }
    }
}

/// Groups related form fields under a semantic legend and optional description.
public struct HFieldset<Content: View>: View {
    @Environment(\.hanaTheme) private var theme

    private let legend: String?
    private let description: String?
    private let content: () -> Content

    public init(
        legend: String? = nil,
        description: String? = nil,
        @ViewBuilder content: @escaping () -> Content
    ) {
        self.legend = legend
        self.description = description
        self.content = content
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: theme.space.s5) {
            if legend != nil || description != nil {
                VStack(alignment: .leading, spacing: theme.space.s1) {
                    if let legend {
                        Text(legend)
                            .hanaText(theme.typography.headline)
                            .foregroundStyle(theme.color.textPrimary)
                    }
                    if let description {
                        Text(description)
                            .hanaText(theme.typography.callout)
                            .foregroundStyle(theme.color.textSecondary)
                    }
                }
            }

            VStack(alignment: .leading, spacing: theme.space.s5) {
                content()
            }
        }
        .accessibilityElement(children: .contain)
    }
}
