// swift-tools-version: 6.0
import PackageDescription

let package = Package(
    name: "HanaUI",
    platforms: [
        .iOS(.v17),
        .macOS(.v14),
    ],
    products: [
        .library(name: "HanaUITokens", targets: ["HanaUITokens"]),
        .library(name: "HanaUIIcons", targets: ["HanaUIIcons"]),
        .library(name: "HanaUIBrandIcons", targets: ["HanaUIBrandIcons"]),
        .library(name: "HanaUICore", targets: ["HanaUICore"]),
        .library(name: "HanaUIChat", targets: ["HanaUIChat"]),
        .library(name: "HanaUIMedia", targets: ["HanaUIMedia"]),
        .library(name: "HanaUICharts", targets: ["HanaUICharts"]),
        .library(name: "HanaUI", targets: ["HanaUI"]),
    ],
    targets: [
        .target(
            name: "HanaUITokens",
            path: "packages/ui-apple/Sources/HanaUITokens",
            resources: [
                .process("Resources"),
            ]
        ),
        .target(
            name: "HanaUIIcons",
            dependencies: ["HanaUITokens"],
            path: "packages/ui-apple/Sources/HanaUIIcons",
            resources: [
                .process("Resources"),
            ]
        ),
        .target(
            name: "HanaUIBrandIcons",
            dependencies: ["HanaUITokens", "HanaUIIcons"],
            path: "packages/ui-apple/Sources/HanaUIBrandIcons",
            resources: [
                .process("Resources"),
            ]
        ),
        .target(
            name: "HanaUICore",
            dependencies: ["HanaUITokens", "HanaUIIcons"],
            path: "packages/ui-apple/Sources/HanaUICore"
        ),
        .target(
            name: "HanaUIChat",
            dependencies: ["HanaUITokens", "HanaUIIcons", "HanaUIBrandIcons", "HanaUICore"],
            path: "packages/ui-apple/Sources/HanaUIChat"
        ),
        .target(
            name: "HanaUIMedia",
            dependencies: ["HanaUITokens", "HanaUIIcons", "HanaUICore"],
            path: "packages/ui-apple/Sources/HanaUIMedia"
        ),
        .target(
            name: "HanaUICharts",
            dependencies: ["HanaUITokens", "HanaUICore"],
            path: "packages/ui-apple/Sources/HanaUICharts"
        ),
        .target(
            name: "HanaUI",
            dependencies: [
                "HanaUITokens",
                "HanaUIIcons",
                "HanaUIBrandIcons",
                "HanaUICore",
                "HanaUIChat",
                "HanaUIMedia",
                "HanaUICharts",
            ],
            path: "packages/ui-apple/Sources/HanaUI"
        ),
        .testTarget(
            name: "HanaUITokensTests",
            dependencies: ["HanaUITokens", "HanaUIIcons", "HanaUIBrandIcons"],
            path: "packages/ui-apple/Tests/HanaUITokensTests"
        ),
        .testTarget(
            name: "HanaUIComponentsTests",
            dependencies: [
                "HanaUITokens",
                "HanaUIIcons",
                "HanaUIBrandIcons",
                "HanaUICore",
                "HanaUIChat",
                "HanaUIMedia",
                "HanaUICharts",
                "HanaUI",
            ],
            path: "packages/ui-apple/Tests/HanaUIComponentsTests"
        ),
    ]
)
