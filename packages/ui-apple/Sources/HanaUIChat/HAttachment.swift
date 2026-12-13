import SwiftUI
import HanaUITokens
import HanaUIIcons
import HanaUICore

public enum HAttachmentKind: String, CaseIterable, Sendable, Hashable {
    case file
    case image
    case audio
    case video
    case code
}

public enum HAttachmentStatus: String, CaseIterable, Sendable, Hashable {
    case ready
    case uploading
    case failed
}

public struct HAttachmentItem: Identifiable, Sendable, Hashable {
    public let id: String
    public let name: String
    public let sizeText: String?
    public let kind: HAttachmentKind
    public let thumbnailURL: URL?
    public let status: HAttachmentStatus
    public let progress: Double?

    public init(
        id: String = UUID().uuidString,
        name: String,
        sizeText: String? = nil,
        kind: HAttachmentKind = .file,
        thumbnailURL: URL? = nil,
        status: HAttachmentStatus = .ready,
        progress: Double? = nil
    ) {
        self.id = id
        self.name = name
        self.sizeText = sizeText
        self.kind = kind
        self.thumbnailURL = thumbnailURL
        self.status = status
        self.progress = progress
    }
}

/// File or image attachment chip/card with upload progress, retry, and remove actions.
public struct HAttachment: View {
    @Environment(\.hanaTheme) private var theme

    private let item: HAttachmentItem
    private let onRemove: (() -> Void)?
    private let onRetry: (() -> Void)?
    private let onTap: (() -> Void)?

    public init(
        item: HAttachmentItem,
        onRemove: (() -> Void)? = nil,
        onRetry: (() -> Void)? = nil,
        onTap: (() -> Void)? = nil
    ) {
        self.item = item
        self.onRemove = onRemove
        self.onRetry = onRetry
        self.onTap = onTap
    }

    private var iconName: HIconName {
        switch item.kind {
        case .file: .fileText
        case .image: .image
        case .audio: .waveform
        case .video: .video
        case .code: .code
        }
    }

    public var body: some View {
        let shape = RoundedRectangle(cornerRadius: theme.radius.md, style: .continuous)
        HStack(spacing: theme.space.s3) {
            ZStack {
                if item.kind == .image, let url = item.thumbnailURL {
                    AsyncImage(url: url) { phase in
                        switch phase {
                        case .success(let image):
                            image.resizable().scaledToFill()
                        default:
                            HIcon(.image, size: .sm, color: theme.color.iconSecondary)
                        }
                    }
                } else {
                    HIcon(iconName, size: .sm, color: item.status == .failed ? theme.color.dangerText : theme.color.iconSecondary)
                }
            }
            .frame(width: 32, height: 32)
            .background(theme.color.surfaceSecondary, in: RoundedRectangle(cornerRadius: theme.radius.xs, style: .continuous))
            .clipShape(RoundedRectangle(cornerRadius: theme.radius.xs, style: .continuous))

            VStack(alignment: .leading, spacing: 2) {
                Text(item.name)
                    .hanaText(theme.typography.caption)
                    .fontWeight(.medium)
                    .foregroundStyle(theme.color.textPrimary)
                    .lineLimit(1)

                if item.status == .uploading {
                    if let progress = item.progress {
                        HProgress(value: progress * 100, max: 100, trackHeight: 3)
                            .frame(width: 80)
                    } else {
                        Text("Uploading…")
                            .hanaText(theme.typography.caption2)
                            .foregroundStyle(theme.color.textSecondary)
                    }
                } else if item.status == .failed {
                    Text("Upload failed")
                        .hanaText(theme.typography.caption2)
                        .foregroundStyle(theme.color.dangerText)
                } else if let sizeText = item.sizeText {
                    Text(sizeText)
                        .hanaText(theme.typography.caption2, tabular: true)
                        .foregroundStyle(theme.color.textTertiary)
                }
            }
            .frame(maxWidth: 160, alignment: .leading)

            if item.status == .failed, let onRetry {
                HIconButton(icon: .refresh, label: "Retry upload", variant: .plain, size: .xs, action: onRetry)
            }

            if let onRemove {
                HIconButton(icon: .close, label: "Remove attachment", variant: .plain, size: .xs, action: onRemove)
            }
        }
        .padding(.horizontal, theme.space.s3)
        .padding(.vertical, theme.space.s2)
        .background(theme.color.surface, in: shape)
        .overlay(
            shape.stroke(item.status == .failed ? theme.color.danger : theme.color.border, lineWidth: theme.border.thin)
        )
        .contentShape(shape)
        .onTapGesture {
            onTap?()
        }
    }
}
